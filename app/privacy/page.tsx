import { PageHeader } from "@/components/brand/PageHeader";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <PageHeader
        index="09"
        label="Privacy"
        title="How enquiry"
        accent="data is used."
      >
        <p>
          {site.name} uses the details you send only to answer the conversation
          you started.
        </p>
      </PageHeader>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl">
          <SpecPanel
            title="Policy"
            rows={[
              {
                label: "Collected",
                value:
                  "Company, contact name, email, phone, and requirement details you submit, solely to respond to your request.",
              },
              {
                label: "Marketing",
                value:
                  "Enquiry submissions are not used to enroll you in marketing unless you provide separate optional consent. We do not sell personal information.",
              },
              {
                label: "Logs",
                value:
                  "Technical logs may include IP addresses for security and abuse prevention. Analytics, when enabled, measure aggregate interactions and do not send enquiry message content to analytics providers.",
              },
              {
                label: "Questions",
                value: (
                  <>
                    Call{" "}
                    <a
                      className="underline underline-offset-4"
                      href={site.phone.href}
                    >
                      {site.phone.display}
                    </a>
                    .
                  </>
                ),
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
