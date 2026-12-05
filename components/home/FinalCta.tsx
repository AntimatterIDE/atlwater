import { Button } from "@/components/brand/Button";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="bg-ink text-ice">
      <div className="container-site section-y grid gap-10 border-t border-white/10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ember">
            Enquire
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.88]">
            Certainty starts
            <span className="block text-ember">with a conversation.</span>
          </h2>
        </div>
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
