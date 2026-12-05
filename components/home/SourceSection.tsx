import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";

export function SourceSection() {
  return (
    <section id="source" className="bg-ice text-ink">
      <div className="grid lg:grid-cols-2">
        <Reveal className="section-y flex flex-col justify-center px-[var(--gutter)]">
          <SectionIntro
            label="Our Source"
            title="The place is real."
            accent="The claims stay exact."
          >
            <p>
              Based in Chatsworth, Georgia, in the Appalachian foothills. We
              bottle natural spring water for organizations evaluating product
              fit.
            </p>
            <p className="text-sm leading-relaxed text-ink/50">
              Landscape imagery sets regional atmosphere — not verified source
              photography.
            </p>
          </SectionIntro>
          <div className="mt-8">
            <Button href="/our-source" variant="secondary">
              Explore the source
            </Button>
          </div>
        </Reveal>

        <div className="relative min-h-[72svh] bg-ink lg:min-h-full">
          <Image
            src="/brand/mountains-atmosphere.jpg"
            alt="Layered North Georgia mountain ridges under a clear sky"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />
        </div>
      </div>
    </section>
  );
}
