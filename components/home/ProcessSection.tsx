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
    <section className="section-y bg-ice">
      <div className="container-site space-y-12">
        <div className="max-w-2xl space-y-5">
          <p className="eyebrow">Partnership process</p>
          <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[0.95] text-ink">
            What happens after
            <span className="block">you enquire</span>
          </h2>
          <Waterline />
          <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
            This is the proposed enquiry workflow. It is not a promise of an
            operational fulfillment process or response-time guarantee.
          </p>
        </div>

        <ol className="grid gap-8 md:grid-cols-3 md:gap-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="md:border-l md:border-ink/12 md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <p className="font-mono text-sm text-ember">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 font-display text-2xl leading-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
