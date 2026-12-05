import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-ice">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: "url(/brand/mountains-atmosphere.jpg)" }}
        aria-hidden="true"
      />
      <div className="hero-veil absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 70% 20%, rgba(126,200,219,0.18), transparent 45%), radial-gradient(ellipse at 20% 80%, rgba(217,74,42,0.12), transparent 40%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative flex min-h-[100svh] flex-col justify-between gap-10 pb-10 pt-10 lg:pb-14 lg:pt-14">
        <div className="grid flex-1 items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
          <div className="max-w-3xl space-y-7">
            <p className="eyebrow !text-aqua">
              Natural Spring Water · Chatsworth, Georgia
            </p>

            <div className="space-y-3">
              <p className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.04em] text-ice">
                North Georgia
                <span className="mt-1 block text-aqua">Natural Springs</span>
              </p>
              <h1 className="max-w-xl font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.15] text-ice/90">
                From the source. For what comes next.
              </h1>
            </div>

            <span className="waterline !bg-ember" aria-hidden="true" />

            <p className="max-w-xl text-base leading-relaxed text-ice/75 sm:text-lg">
              {site.description}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button href="/business-enquiries" variant="inverse">
                Discuss Your Water Needs
              </Button>
              <Button
                href="/our-water"
                variant="secondary"
                className="!border-ice/35 !text-ice hover:!border-ice hover:!bg-ice/10"
              >
                Explore Our Water
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="stage-orb w-full max-w-[26rem] p-4 lg:max-w-[30rem] lg:p-6">
              <BottleStage />
            </div>
          </div>
        </div>

        <dl className="spec-strip border-ice/20 text-ice">
          <div>
            <dt className="!text-ice/50">Category</dt>
            <dd className="!text-ice">Natural Spring Water</dd>
          </div>
          <div>
            <dt className="!text-ice/50">Origin</dt>
            <dd className="!text-ice">Chatsworth, Georgia</dd>
          </div>
          <div>
            <dt className="!text-ice/50">Model</dt>
            <dd className="!text-ice">Brand + B2B Enquiry</dd>
          </div>
          <div>
            <dt className="!text-ice/50">Next Step</dt>
            <dd className="!text-ice">Discuss Fit</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
