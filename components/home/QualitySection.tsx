import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { hasQualityContent, qualityPageCopy } from "@/content/quality";

export function QualitySection() {
  const hasDocs = hasQualityContent();

  return (
    <section className="section-y border-y border-ink/8 bg-paper">
      <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-6">
          <p className="eyebrow">Quality & responsibility</p>
          <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[0.95] text-ink">
            Evidence when it is
            <span className="block text-mineral">ready to publish</span>
          </h2>
          <Waterline />
          <p className="measure text-lg leading-relaxed text-ink/75">
            At North Georgia Natural Springs, our mission is to provide
            high-quality bottled water products while promoting sustainability
            and environmental responsibility.
          </p>
          <p className="measure text-sm leading-relaxed text-ink/55">
            {qualityPageCopy.missionNote}
          </p>
        </div>

        <div className="relative overflow-hidden bg-ink p-8 text-ice sm:p-10">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember/20 blur-2xl"
            aria-hidden="true"
          />
          <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-aqua">
            What we can show today
          </h3>
          {hasDocs ? (
            <p className="mt-5 text-base leading-relaxed text-ice/75">
              Approved quality documents are available on the Quality page.
            </p>
          ) : (
            <p className="mt-5 text-base leading-relaxed text-ice/75">
              {qualityPageCopy.emptyState}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {hasDocs ? (
              <Button href="/quality" variant="inverse">
                View quality documents
              </Button>
            ) : null}
            <Button
              href="/business-enquiries"
              variant="secondary"
              className="!border-ice/30 !text-ice hover:!border-ice hover:!bg-ice/10"
            >
              Discuss specifications
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
