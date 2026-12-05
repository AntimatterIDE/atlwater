import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";

export function SourceSection() {
  return (
    <section id="source" className="bg-ice text-ink">
      <div className="grid sm:grid-cols-2">
        <div className="section-y px-[var(--gutter)] sm:border-r sm:border-ink/10">
          <SectionIntro
            index="02"
            label="Our Source"
            title="The place is real."
            accent="The claims stay exact."
          >
            <p>
              North Georgia Natural Springs is based in Chatsworth, Georgia, in
              the foothills of the Appalachian region. We bottle natural spring
              water for organizations and partners evaluating product fit.
            </p>
            <p className="text-sm leading-relaxed text-ink/55">
              Landscape imagery here sets regional atmosphere. It is not
              presented as a verified photograph of a specific source property
              unless and until that relationship is confirmed.
            </p>
          </SectionIntro>
          <div className="mt-8">
            <Button href="/our-source" variant="secondary">
              See the source
            </Button>
          </div>
        </div>

        <div className="relative min-h-[70svh] bg-ink sm:min-h-full">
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
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 to-transparent p-5">
            <p className="max-w-[18rem] font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice">
              Regional atmosphere · Not verified source photography
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
