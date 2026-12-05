import Link from "next/link";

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
        <div className="max-w-3xl space-y-5">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ember">
            Pathways
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.9]">
            Four ways
            <span className="block">the conversation starts.</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ice/65 sm:text-lg">
            These pathways route your enquiry. They do not imply that every
            service line is currently offered.
          </p>
        </div>

        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {pathways.map((item) => (
            <Link
              key={item.intention}
              href={`/business-enquiries?intention=${item.intention}`}
              className="group bg-ink p-7 transition-colors hover:bg-navy-950 sm:p-9"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-mono text-xs text-ember">{item.index}</p>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ember opacity-0 transition-opacity group-hover:opacity-100">
                  Start enquiry →
                </p>
              </div>
              <h3 className="mt-6 font-display text-3xl leading-none text-ice transition-colors group-hover:text-ember">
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
