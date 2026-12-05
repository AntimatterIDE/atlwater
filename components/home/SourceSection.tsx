import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { SourceReveal } from "@/components/motion/SourceReveal";

export function SourceSection() {
  return (
    <section id="source" className="section-y bg-ice">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <SourceReveal className="relative aspect-[5/6] overflow-hidden bg-mist sm:aspect-[4/5]">
          <Image
            src="/brand/mountains-atmosphere.jpg"
            alt="Layered North Georgia mountain ridges under a clear sky"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ice/80">
              Regional atmosphere · Not verified source property photography
            </p>
          </div>
        </SourceReveal>

        <div className="space-y-6">
          <p className="eyebrow">Our Source</p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.92] text-ink">
            The place is real.
            <span className="block">The claims stay exact.</span>
          </h2>
          <Waterline />
          <p className="measure text-lg leading-relaxed text-ink/75">
            North Georgia Natural Springs is based in Chatsworth, Georgia, in the
            foothills of the Appalachian region. We bottle natural spring water
            for organizations and partners evaluating product fit.
          </p>
          <p className="measure text-sm leading-relaxed text-ink/55">
            Landscape imagery here sets regional atmosphere. It is not presented
            as a verified photograph of a specific source property unless and
            until that relationship is confirmed.
          </p>
          <Button href="/our-source" variant="tertiary">
            Read the source story
          </Button>
        </div>
      </div>
    </section>
  );
}
