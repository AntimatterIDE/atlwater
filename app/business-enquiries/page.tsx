import { Suspense } from "react";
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

      <section className="border-b border-ink/10 bg-ink text-ice">
        <div className="container-site section-y max-w-4xl">
          <p className="eyebrow !text-aqua">Business enquiries</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92]">
            Discuss your
            <span className="block text-ember">water needs</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ice/70">
            Share requirements for sourcing, distribution interest, retail or
            hospitality programs, or other business conversations. Submitting an
            enquiry does not create an order, reserve supply, or approve a
            distributorship.
          </p>
          <div className="mt-6 space-y-2 text-sm text-ice/65">
            <p>
              Prefer to talk now?{" "}
              <a className="font-semibold text-aqua underline" href={site.phone.href}>
                Call {site.phone.display}
              </a>
            </p>
            <p>
              {site.fax.label}: {site.fax.display}
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl">
          <Suspense
            fallback={
              <div className="border border-ink/10 bg-paper p-8 text-sm text-ink/55">
                Loading enquiry form…
              </div>
            }
          >
            <EnquiryForm searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
