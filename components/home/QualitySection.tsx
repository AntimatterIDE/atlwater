import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { hasQualityContent, qualityPageCopy } from "@/content/quality";

export function QualitySection() {
  const hasDocs = hasQualityContent();

  return (
    <section className="section-y bg-white/50">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Quality & responsibility
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Evidence when it is ready to publish
          </h2>
          <Waterline />
          <p className="measure text-base leading-relaxed text-navy-900/80">
            At North Georgia Natural Springs, our mission is to provide
            high-quality bottled water products while promoting sustainability
            and environmental responsibility.
          </p>
          <p className="measure text-sm leading-relaxed text-navy-900/60">
            {qualityPageCopy.missionNote}
          </p>
        </div>

        <div className="border border-stone-100 bg-stone-50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-mineral-600">
            What we can show today
          </h3>
          {hasDocs ? (
            <p className="mt-4 text-sm leading-relaxed text-navy-900/80">
              Approved quality documents are available on the Quality page.
            </p>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-navy-900/80">
              {qualityPageCopy.emptyState}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {hasDocs ? (
              <Button href="/quality" variant="secondary">
                View quality documents
              </Button>
            ) : null}
            <Button href="/business-enquiries" variant="tertiary">
              Discuss specifications
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
