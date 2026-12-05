import { Suspense } from "react";
import { Waterline } from "@/components/brand/Waterline";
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
    <main id="main-content" className="section-y">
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

      <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Business enquiries
          </p>
          <h1 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Discuss your water needs
          </h1>
          <Waterline />
          <p className="text-base leading-relaxed text-navy-900/80">
            Use this form to share requirements for sourcing, distribution
            interest, retail or hospitality programs, or other business
            conversations. Submitting an enquiry does not create an order,
            reserve supply, or approve a distributorship.
          </p>
          <div className="space-y-2 text-sm text-navy-900/75">
            <p>
              Prefer to talk now?{" "}
              <a className="font-medium underline" href={site.phone.href}>
                Call {site.phone.display}
              </a>
            </p>
            <p>
              {site.fax.label}: {site.fax.display}
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="border border-stone-100 bg-white/70 p-8 text-sm text-navy-900/60">
              Loading enquiry form…
            </div>
          }
        >
          <EnquiryForm searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
