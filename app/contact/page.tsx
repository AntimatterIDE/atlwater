import { Button } from "@/components/brand/Button";
import { PageHeader } from "@/components/brand/PageHeader";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { formatAddressLines, site } from "@/content/site";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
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

      <PageHeader
        index="08"
        label="Contact"
        title="Call, or"
        accent="discuss fit."
      >
        <p>
          For commercial conversations, use the business enquiry form or call
          us. We do not publish unverified opening hours or visitor-center
          access on this page.
        </p>
        <div className="pt-2">
          <Button href="/business-enquiries" variant="inverse">
            Start a conversation
          </Button>
        </div>
      </PageHeader>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl">
          <SpecPanel
            title={site.name}
            rows={[
              { label: "Address", value: address.join(", ") },
              {
                label: "Phone",
                value: (
                  <a className="underline underline-offset-4" href={site.phone.href}>
                    {site.phone.display}
                  </a>
                ),
              },
              { label: "Fax", value: `${site.fax.label} ${site.fax.display}` },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
