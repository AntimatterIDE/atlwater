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
      <section className="border-b border-ink/10 bg-ink text-ice">
        <div className="container-site section-y max-w-3xl">
          <p className="eyebrow !text-aqua">Privacy</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92]">
            Privacy policy
          </h1>
        </div>
      </section>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl space-y-5 text-base leading-relaxed text-ink/75">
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
            <a className="font-semibold text-mineral underline" href={site.phone.href}>
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
