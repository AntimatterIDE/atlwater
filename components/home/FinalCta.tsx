import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section className="section-y border-t border-stone-100 bg-stone-100/70">
      <div className="container-site max-w-3xl space-y-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
          Start a conversation
        </p>
        <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
          Ready to discuss your water needs?
        </h2>
        <div className="flex justify-center">
          <Waterline className="max-w-[5rem]" />
        </div>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-navy-900/75">
          Share your requirements through our business enquiry form, or call us
          directly. An enquiry is a conversation starter — not an order,
          supply guarantee, or binding quote.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/business-enquiries">Discuss Your Water Needs</Button>
          <Button href={site.phone.href} variant="secondary">
            Call {site.phone.display}
          </Button>
        </div>
      </div>
    </section>
  );
}
