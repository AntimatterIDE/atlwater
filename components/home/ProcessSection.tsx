import { Waterline } from "@/components/brand/Waterline";

const steps = [
  {
    title: "Share your requirements",
    body: "Tell us your intention, destination region, and what you need to evaluate.",
  },
  {
    title: "Discuss fit",
    body: "We review whether the enquiry aligns with what we can responsibly discuss.",
  },
  {
    title: "Confirm details",
    body: "Specifications and commercial terms are confirmed in conversation — not by submitting this form alone.",
  },
] as const;

export function ProcessSection() {
  return (
    <section className="section-y">
      <div className="container-site space-y-10">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Partnership process
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            What happens after you enquire
          </h2>
          <Waterline />
          <p className="text-base leading-relaxed text-navy-900/75">
            This is the proposed enquiry workflow. It is not a promise of an
            operational fulfillment process or response-time guarantee.
          </p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-mineral-600 pt-5">
              <p className="font-mono text-xs text-mineral-600">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-900/70">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
