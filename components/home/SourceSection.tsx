import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { SourceReveal } from "@/components/motion/SourceReveal";

export function SourceSection() {
  return (
    <section id="source" className="section-y bg-white/50">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <SourceReveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] bg-stone-100">
          <Image
            src="/brand/mountains-atmosphere.jpg"
            alt="Layered North Georgia mountain ridges under a clear sky"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </SourceReveal>

        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Our Source
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Grounded in North Georgia
          </h2>
          <Waterline />
          <p className="measure text-base leading-relaxed text-navy-900/80">
            North Georgia Natural Springs is based in Chatsworth, Georgia, in the
            foothills of the Appalachian region. We bottle natural spring water
            for organizations and partners evaluating product fit.
          </p>
          <p className="measure text-sm leading-relaxed text-navy-900/60">
            The landscape image shown here is used for regional atmosphere. It is
            not presented as a verified photograph of a specific source property
            unless and until that relationship is confirmed.
          </p>
          <Button href="/our-source" variant="tertiary">
            Read the source story
          </Button>
        </div>
      </div>
    </section>
  );
}
