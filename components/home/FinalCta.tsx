import { Button } from "@/components/brand/Button";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ice">
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: "url(/brand/mountains-atmosphere.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="hero-veil absolute inset-0" aria-hidden="true" />

      <div className="container-site relative section-y max-w-4xl text-center">
        <p className="eyebrow mx-auto !text-aqua">Start a conversation</p>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
          Ready to discuss
          <span className="block text-ember">your water needs?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ice/70 sm:text-lg">
          Share your requirements through our business enquiry form, or call us
          directly. An enquiry is a conversation starter — not an order, supply
          guarantee, or binding quote.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/business-enquiries" variant="inverse">
            Discuss Your Water Needs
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
    </section>
  );
}
