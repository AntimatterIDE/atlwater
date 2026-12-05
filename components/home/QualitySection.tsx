import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";
import { hasQualityContent, qualityPageCopy } from "@/content/quality";

export function QualitySection() {
  const hasDocs = hasQualityContent();

  return (
    <section className="border-y border-ink/10 bg-paper">
      <div className="grid lg:grid-cols-2">
        <Reveal className="section-y px-[var(--gutter)]">
          <SectionIntro
            index="05"
            label="Quality"
            title="Evidence when it is"
            accent="ready to publish"
          >
            <p>
              At North Georgia Natural Springs, our mission is to provide
              high-quality bottled water products while promoting sustainability
              and environmental responsibility.
            </p>
            <p className="text-sm leading-relaxed text-ink/50">
              {qualityPageCopy.missionNote}
            </p>
          </SectionIntro>
        </Reveal>

        <Reveal
          delay={0.08}
          className="relative border-t border-ink/10 bg-ink text-ice lg:border-t-0 lg:border-l lg:border-white/10"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ember"
            aria-hidden="true"
          />
          <div className="section-y px-[var(--gutter)]">
            <p className="kicker">What we can show today</p>
            <p className="mt-6 max-w-md font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.03em] text-ice">
              {hasDocs
                ? "Approved quality documents are on the record."
                : "The record is empty until evidence is approved."}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ice/65">
              {hasDocs
                ? "Approved quality documents are available on the Quality page."
                : qualityPageCopy.emptyState}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {hasDocs ? (
                <Button href="/quality" variant="inverse">
                  See the record
                </Button>
              ) : null}
              <Button
                href="/business-enquiries"
                variant={hasDocs ? "ghost" : "inverse"}
              >
                Ask about specifications
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
