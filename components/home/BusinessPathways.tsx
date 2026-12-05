"use client";

import Link from "next/link";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";

const pathways = [
  {
    intention: "sourcing",
    index: "01",
    title: "Sourcing water",
    body: "Share volume hypotheses, destination region, and timing so we can discuss fit.",
    cta: "Enquire",
  },
  {
    intention: "distribution",
    index: "02",
    title: "Distribution interest",
    body: "Tell us about territory and channels. This opens a conversation — not an automatic appointment.",
    cta: "Enquire",
  },
  {
    intention: "retail-hospitality",
    index: "03",
    title: "Retail or hospitality",
    body: "Explore whether our water and formats can support your program requirements.",
    cta: "Enquire",
  },
  {
    intention: "other",
    index: "04",
    title: "Other business enquiry",
    body: "Partnership ideas and adjacent commercial questions are welcome here.",
    cta: "Enquire",
  },
] as const;

export function BusinessPathways() {
  return (
    <section className="section-y bg-ink text-ice">
      <div className="container-site space-y-12">
        <Reveal>
          <SectionIntro
            index="04"
            label="Pathways"
            title="Four ways"
            accent="the conversation starts."
            tone="ice"
          >
            <p>
              These pathways route your enquiry. They do not imply that every
              service line is currently offered.
            </p>
          </SectionIntro>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            {pathways.map((item) => (
              <Link
                key={item.intention}
                href={`/business-enquiries?intention=${item.intention}`}
                className="group relative bg-ink p-7 transition-colors duration-300 hover:bg-navy-950 sm:p-9"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <p className="kicker">{item.index}</p>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice/45 transition-colors duration-300 group-hover:text-ember">
                    {item.cta}
                  </p>
                </div>
                <h3 className="mt-6 font-display text-3xl leading-none tracking-[-0.03em] text-ice transition-transform duration-500 group-hover:translate-x-1">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ice/60">
                  {item.body}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
