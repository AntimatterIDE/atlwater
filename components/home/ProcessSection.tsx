import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";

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
        <Reveal>
          <SectionIntro
            label="Process"
            title="What happens after you enquire."
          >
            <p>
              Proposed enquiry workflow — not a promise of fulfillment timing or
              response guarantees.
            </p>
          </SectionIntro>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => (
              <li key={step.title}>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-mineral">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-3xl leading-none tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
