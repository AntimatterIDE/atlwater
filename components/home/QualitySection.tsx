import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { hasQualityContent, qualityPageCopy } from "@/content/quality";

export function QualitySection() {
  const hasDocs = hasQualityContent();

  return (
    <section className="border-y border-ink/10 bg-paper">
      <div className="grid sm:grid-cols-2">
        <div className="section-y px-[var(--gutter)]">
          <SectionIntro
            index="06"
            label="Quality"
            title="Evidence when it is"
            accent="ready to publish"
          >
            <p>
              At North Georgia Natural Springs, our mission is to provide
              high-quality bottled water products while promoting sustainability
              and environmental responsibility.
            </p>
            <p className="text-sm leading-relaxed text-ink/55">
              {qualityPageCopy.missionNote}
            </p>
          </SectionIntro>
        </div>

        <div className="relative border-t border-ink/10 bg-ink text-ice sm:border-t-0 sm:border-l sm:border-white/10">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ember"
            aria-hidden="true"
          />
          <div className="section-y px-[var(--gutter)]">
            <p className="kicker">What we can show today</p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ice/75 sm:text-lg">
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
                variant={hasDocs ? "secondary" : "inverse"}
                className={
                  hasDocs
                    ? "!border-ice/30 !text-ice hover:!border-ice hover:!bg-ice/10"
                    : undefined
                }
              >
                Discuss fit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
