import Link from "next/link";
import { SectionIntro } from "@/components/brand/SectionIntro";

const pathways = [
  {
    intention: "sourcing",
    index: "01",
    title: "Sourcing water",
    body: "Share volume hypotheses, destination region, and timing so we can discuss fit.",
  },
  {
    intention: "distribution",
    index: "02",
    title: "Distribution interest",
    body: "Tell us about territory and channels. This opens a conversation — not an automatic appointment.",
  },
  {
    intention: "retail-hospitality",
    index: "03",
    title: "Retail or hospitality",
    body: "Explore whether our water and formats can support your program requirements.",
  },
  {
    intention: "other",
    index: "04",
    title: "Other business enquiry",
    body: "Partnership ideas and adjacent commercial questions are welcome here.",
  },
] as const;

export function BusinessPathways() {
  return (
    <section className="section-y bg-ink text-ice">
      <div className="container-site space-y-12">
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

        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {pathways.map((item) => (
            <Link
              key={item.intention}
              href={`/business-enquiries?intention=${item.intention}`}
              className="group bg-ink p-7 transition-colors hover:bg-navy-950 sm:p-9"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="kicker">{item.index}</p>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice/70 group-hover:text-ember">
                  Discuss fit
                </p>
              </div>
              <h3 className="mt-6 font-display text-3xl leading-none tracking-[-0.03em] text-ice">
                {item.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ice/60">
                {item.body}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
