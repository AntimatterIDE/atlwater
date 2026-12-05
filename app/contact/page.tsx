import { Button } from "@/components/brand/Button";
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
    <main id="main-content">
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

      <section className="border-b border-ink/10 bg-ink text-ice">
        <div className="container-site section-y max-w-4xl">
          <p className="eyebrow !text-aqua">Contact</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92]">
            Reach the
            <span className="block text-ember">team</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ice/70">
            For commercial conversations, use the business enquiry form or call
            us. We do not publish unverified opening hours or visitor-center
            access on this page.
          </p>
          <div className="mt-8">
            <Button href="/business-enquiries" variant="inverse">
              Discuss Your Water Needs
            </Button>
          </div>
        </div>
      </section>

      <section className="section-y bg-ice">
        <div className="container-site">
          <address className="max-w-xl space-y-4 border border-ink/10 bg-paper p-8 not-italic sm:p-10">
            <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ember">
              {site.name}
            </h2>
            {address.map((line) => (
              <p key={line} className="text-lg text-ink">
                {line}
              </p>
            ))}
            <p className="pt-2 text-lg text-ink">
              Phone:{" "}
              <a className="font-semibold text-mineral underline" href={site.phone.href}>
                {site.phone.display}
              </a>
            </p>
            <p className="text-lg text-ink">
              {site.fax.label}: {site.fax.display}
            </p>
          </address>
        </div>
      </section>
    </main>
  );
}
