import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-100">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "url(/brand/mountains-atmosphere.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-50/80 via-stone-50/92 to-stone-50" />

      <div className="container-site relative grid items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
        <div className="order-1 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            {site.name}
          </p>
          <h1 className="font-display measure-narrow text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl lg:text-[4rem]">
            From North Georgia. For what comes next.
          </h1>
          <Waterline />
          <p className="measure text-lg leading-relaxed text-navy-900/80">
            {site.description}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/business-enquiries">Discuss Your Water Needs</Button>
            <Button href="/our-water" variant="secondary">
              Explore Our Water
            </Button>
          </div>
        </div>

        <div className="order-2 flex justify-center lg:justify-end">
          <BottleStage />
        </div>
      </div>
    </section>
  );
}
