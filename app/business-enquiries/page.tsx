import { Suspense } from "react";
import { PageHeader } from "@/components/brand/PageHeader";
import { EnquiryWizard } from "@/components/enquiry/EnquiryWizard";
import { site } from "@/content/site";
import {
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Business Enquiries",
  description:
    "Start a business conversation with North Georgia Natural Springs about sourcing, distribution interest, retail or hospitality needs, and other partnership questions.",
  path: "/business-enquiries",
});

async function EnquiryForm({
  searchParams,
}: {
  searchParams: Promise<{ intention?: string | string[] }>;
}) {
  const params = await searchParams;
  const intentionRaw = params.intention;
  const initialIntention = Array.isArray(intentionRaw)
    ? intentionRaw[0]
    : intentionRaw;

  return <EnquiryWizard initialIntention={initialIntention} />;
}

export default function BusinessEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ intention?: string | string[] }>;
}) {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Business Enquiries", path: "/business-enquiries" },
            ]),
          ),
        }}
      />

      <PageHeader
        index="04"
        label="Business enquiries"
        title="Certainty starts"
        accent="with a conversation."
      >
        <p>
          Share requirements for sourcing, distribution interest, retail or
          hospitality programs, or other business conversations. Submitting an
          enquiry does not create an order, reserve supply, or approve a
          distributorship.
        </p>
        <p className="text-sm text-ice/65">
          Prefer to talk now?{" "}
          <a className="text-ice underline underline-offset-4" href={site.phone.href}>
            Call {site.phone.display}
          </a>
          . {site.fax.label}: {site.fax.display}
        </p>
      </PageHeader>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl">
          <Suspense
            fallback={
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/45">
                Loading enquiry form
              </p>
            }
          >
            <EnquiryForm searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
