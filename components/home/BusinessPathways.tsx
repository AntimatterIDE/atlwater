import Link from "next/link";
import { Waterline } from "@/components/brand/Waterline";

const pathways = [
  {
    intention: "sourcing",
    title: "Sourcing water",
    body: "Share volume hypotheses, destination region, and timing so we can discuss fit.",
  },
  {
    intention: "distribution",
    title: "Distribution interest",
    body: "Tell us about territory and channels. This opens a conversation — not an automatic appointment.",
  },
  {
    intention: "retail-hospitality",
    title: "Retail or hospitality",
    body: "Explore whether our water and formats can support your program requirements.",
  },
  {
    intention: "other",
    title: "Other business enquiry",
    body: "Partnership ideas and adjacent commercial questions are welcome here.",
  },
] as const;

export function BusinessPathways() {
  return (
    <section className="section-y bg-navy-900 text-stone-50">
      <div className="container-site space-y-10">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-aqua-400">
            Business pathways
          </p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Choose how you want to start the conversation
          </h2>
          <span className="block h-px w-24 bg-aqua-400" aria-hidden="true" />
          <p className="text-base leading-relaxed text-stone-50/75">
            These pathways route your enquiry. They do not imply that every
            service line is currently offered.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {pathways.map((item) => (
            <Link
              key={item.intention}
              href={`/business-enquiries?intention=${item.intention}`}
              className="group border border-white/15 bg-white/5 p-6 transition-colors hover:bg-white/10"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-aqua-400">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-50/70">
                {item.body}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-aqua-400">
                Start enquiry
              </p>
            </Link>
          ))}
        </div>

        <Waterline className="!bg-aqua-400 max-w-[4rem]" animated={false} />
      </div>
    </section>
  );
}
