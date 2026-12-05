import { Button } from "@/components/brand/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink text-ice">
      <div
        className="pointer-events-none absolute inset-0 bottle-glow opacity-40"
        aria-hidden="true"
      />
      <div className="container-site relative section-y grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <Reveal>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua">
            Enquire
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,7vw,5.4rem)] leading-[0.88] tracking-[-0.045em] text-ice">
            Certainty starts with a conversation.
          </h2>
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
