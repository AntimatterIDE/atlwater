import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { formatAddressLines, site } from "@/content/site";
import {
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact North Georgia Natural Springs in Chatsworth, Georgia by phone or business enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const address = formatAddressLines();

  return (
    <main id="main-content" className="section-y">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        }}
      />

      <div className="container-site grid gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Contact
          </p>
          <h1 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Reach the team
          </h1>
          <Waterline />
          <p className="text-base leading-relaxed text-navy-900/80">
            For commercial conversations, use the business enquiry form or call
            us. We do not publish unverified opening hours or visitor-center
            access on this page.
          </p>
          <Button href="/business-enquiries">Discuss Your Water Needs</Button>
        </div>

        <address className="space-y-4 border border-stone-100 bg-white/70 p-6 not-italic">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-mineral-600">
            {site.name}
          </h2>
          {address.map((line) => (
            <p key={line} className="text-base text-navy-900">
              {line}
            </p>
          ))}
          <p className="text-base text-navy-900">
            Phone:{" "}
            <a className="font-medium underline" href={site.phone.href}>
              {site.phone.display}
            </a>
          </p>
          <p className="text-base text-navy-900">
            {site.fax.label}: {site.fax.display}
          </p>
        </address>
      </div>
    </main>
  );
}
