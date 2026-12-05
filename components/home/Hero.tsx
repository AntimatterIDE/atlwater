import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";

const specs = [
  { label: "Origin", value: "Chatsworth, Georgia" },
  { label: "Water", value: "Natural spring" },
  { label: "Standard", value: "Only proven facts" },
  { label: "Next", value: "A real conversation" },
] as const;

export function Hero() {
  return (
    <section className="bg-ink text-ice">
      <div className="grid sm:min-h-[calc(100svh-4.75rem)] sm:grid-cols-[minmax(0,1.08fr)_minmax(16rem,0.92fr)] sm:grid-rows-[auto_1fr_auto]">
        <div className="order-1 px-[var(--gutter)] pb-6 pt-7 sm:col-start-1 sm:row-start-1 sm:border-r sm:border-white/10 sm:pb-0 sm:pt-10">
          <p className="kicker">
            01 — {site.address.city}, {site.address.region}
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.4rem,8.2vw,7.4rem)] leading-[0.8] tracking-[-0.05em] text-ice sm:mt-6">
            <span className="sr-only">{site.name}. </span>
            Source
            <span className="block">to</span>
            <span className="block text-ember">certainty.</span>
          </h1>
        </div>

        <div className="relative order-2 min-h-[58svh] bg-[#070d16] sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:min-h-0">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-ember"
            aria-hidden="true"
          />
          <div className="h-full sm:absolute sm:inset-0">
            <BottleStage layout="plate" />
          </div>
          <p className="pointer-events-none absolute bottom-4 left-4 z-10 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice/45">
            Provisional packaging
          </p>
        </div>

        <div className="order-3 max-w-md px-[var(--gutter)] py-6 sm:col-start-1 sm:row-start-2 sm:border-r sm:border-white/10 sm:py-8">
          <p className="text-base leading-relaxed text-ice/72 sm:text-lg">
            Natural spring water from Chatsworth. Built for partners who need a
            clear commercial conversation — what we can state, and nothing we
            cannot.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/business-enquiries" variant="inverse">
              Discuss fit
            </Button>
            <Button
              href="/our-water"
              variant="secondary"
              className="!border-white/25 !text-ice hover:!border-white hover:!bg-white/10"
            >
              See the facts
            </Button>
          </div>
        </div>

        <dl className="order-4 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 px-[var(--gutter)] py-5 sm:col-start-1 sm:row-start-3 sm:border-r sm:border-white/10">
          {specs.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ice/45">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-ice">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
