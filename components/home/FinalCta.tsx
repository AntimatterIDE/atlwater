import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="border-t border-white/10 bg-ink text-ice">
      <div className="container-site section-y grid gap-10 sm:grid-cols-[1.15fr_0.85fr] sm:items-end">
        <SectionIntro
          index="08"
          label="Enquire"
          title="Certainty starts"
          accent="with a conversation."
          tone="ice"
        />
        <div>
          <p className="max-w-md text-base leading-relaxed text-ice/70 sm:text-lg">
            Share requirements through the enquiry form, or call. An enquiry
            starts a conversation — not an order, a supply guarantee, or a quote.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/business-enquiries" variant="inverse">
              Discuss fit
            </Button>
            <Button
              href={site.phone.href}
              variant="secondary"
              className="!border-ice/35 !text-ice hover:!border-ice hover:!bg-ice/10"
            >
              Call {site.phone.display}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
