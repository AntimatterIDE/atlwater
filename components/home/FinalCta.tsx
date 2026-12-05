import { Button } from "@/components/brand/Button";
import { Reveal } from "@/components/motion/Reveal";
import { StaggeredText } from "@/components/motion/StaggeredText";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink text-ice">
      <div
        className="pointer-events-none absolute inset-0 hero-atmosphere opacity-60"
        aria-hidden="true"
      />
      <div className="container-site relative section-y grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <Reveal>
          <p className="kicker">07 — Enquire</p>
          <StaggeredText
            as="h2"
            text="Certainty starts|with a conversation."
            separator="|"
            accentLine={1}
            stagger={0.1}
            className="mt-5 font-display text-[clamp(3rem,7vw,5.8rem)] leading-[0.86] tracking-[-0.045em] text-ice"
          />
        </Reveal>

        <Reveal delay={0.12}>
          <p className="max-w-md text-base leading-relaxed text-ice/70 sm:text-lg">
            Share requirements through the enquiry form, or call. An enquiry
            starts a conversation — not an order, a supply guarantee, or a quote.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/business-enquiries" variant="inverse">
              Start a conversation
            </Button>
            <Button href={site.phone.href} variant="ghost">
              Call {site.phone.display}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
