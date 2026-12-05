import { Waterline } from "@/components/brand/Waterline";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content" className="section-y">
      <div className="container-site max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
          Privacy
        </p>
        <h1 className="font-display text-4xl font-semibold text-navy-900">
          Privacy policy
        </h1>
        <Waterline />
        <div className="space-y-4 text-base leading-relaxed text-navy-900/80">
          <p>
            {site.name} collects business enquiry information you voluntarily
            submit — such as company name, contact name, email address, phone
            number, and requirement details — solely to respond to your request.
          </p>
          <p>
            Enquiry submissions are not used to enroll you in marketing unless
            you provide separate optional consent. We do not sell personal
            information.
          </p>
          <p>
            Technical logs may include IP addresses for security and abuse
            prevention. Analytics, when enabled, measure aggregate interactions
            and do not send enquiry message content to analytics providers.
          </p>
          <p>
            For privacy questions, call{" "}
            <a className="underline" href={site.phone.href}>
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
