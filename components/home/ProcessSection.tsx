import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  {
    index: "01",
    title: "Share your requirements",
    body: "Tell us your intention, destination region, and what you need to evaluate.",
  },
  {
    index: "02",
    title: "Discuss fit",
    body: "We review whether the enquiry aligns with what we can responsibly discuss.",
  },
  {
    index: "03",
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
            index="06"
            label="Process"
            title="What happens after"
            accent="you enquire"
          >
            <p>
              Proposed enquiry workflow — not a promise of fulfillment timing or
              response guarantees.
            </p>
          </SectionIntro>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="grid gap-px bg-ink/10 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.index}
                className="group bg-ice p-7 transition-colors duration-300 hover:bg-paper sm:p-9"
              >
                <p className="kicker">{step.index}</p>
                <h3 className="mt-6 font-display text-3xl leading-none tracking-[-0.03em] text-ink">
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
