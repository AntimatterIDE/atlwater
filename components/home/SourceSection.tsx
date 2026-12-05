import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";

export function SourceSection() {
  return (
    <section id="source" className="bg-ice text-ink">
      <div className="grid lg:grid-cols-2">
        <Reveal className="section-y flex flex-col justify-center px-[var(--gutter)] lg:border-r lg:border-ink/10">
          <SectionIntro
            index="02"
            label="Our Source"
            title="The place is real."
            accent="The claims stay exact."
          >
            <p>
              North Georgia Natural Springs is based in Chatsworth, Georgia, in
              the foothills of the Appalachian region. We bottle natural spring
              water for organizations evaluating product fit.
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
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-ember"
            aria-hidden="true"
          />
          <Image
            src="/brand/mountains-atmosphere.jpg"
            alt="Layered North Georgia mountain ridges under a clear sky"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" />
        </div>
      </div>
    </section>
  );
}
