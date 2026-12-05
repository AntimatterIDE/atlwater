import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { Reveal } from "@/components/motion/Reveal";
import { getConfirmedClaims } from "@/content/claims";
import { getPrimaryProduct } from "@/content/products";
import { formatAddressLines, site } from "@/content/site";

export function WaterSection() {
  const product = getPrimaryProduct();
  const confirmed = getConfirmedClaims();
  const address = formatAddressLines().join(", ");

  const confirmedRows = [
    {
      label: "Operating location",
      value: address,
      visible: confirmed.some((c) => c.id === "location-chatsworth"),
    },
    {
      label: "Product category",
      value: "Natural spring water / bottled water",
      visible: confirmed.some((c) => c.id === "category-spring-water"),
    },
    {
      label: "Direct contact",
      value: site.phone.display,
      visible: confirmed.some((c) => c.id === "phone-primary"),
    },
  ]
    .filter((slot) => slot.visible)
    .map(({ label, value }) => ({ label, value }));

  return (
    <section id="water" className="border-y border-ink/10 bg-paper">
      <div className="grid lg:grid-cols-2">
        <Reveal className="section-y px-[var(--gutter)]">
          <SectionIntro
            index="03"
            label="Our Water"
            title="Clear water."
            accent="Clear facts."
          >
            <p>
              {product?.description ??
                "Natural spring water from Chatsworth, Georgia."}
            </p>
            <p className="text-sm leading-relaxed text-ink/55">
              The “pH 7+” mark on brand artwork is graphics, not a dated
              laboratory analysis. Approved reports appear with units, sample
              date, laboratory, and scope.
            </p>
          </SectionIntro>
          <div className="mt-8">
            <Button href="/our-water" variant="secondary">
              See the facts
            </Button>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="section-y space-y-10 border-t border-ink/10 px-[var(--gutter)] lg:border-t-0 lg:border-l lg:border-ink/10"
        >
          <div>
            <div className="mb-5 h-px w-16 mineral-rule" aria-hidden="true" />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-0">
              {[
                { label: "Origin", value: "Chatsworth, Georgia" },
                { label: "Water", value: "Natural spring" },
                { label: "Standard", value: "Only proven facts" },
                { label: "Next", value: "A real conversation" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={
                    i > 0
                      ? "sm:border-l sm:border-ink/10 sm:pl-5"
                      : undefined
                  }
                >
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-mineral">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <SpecPanel
            title="What we can state today"
            rows={[
              {
                label: "Category",
                value: product?.category ?? "Natural spring water",
              },
              {
                label: "Origin locality",
                value: product?.originLocality ?? "Chatsworth, Georgia",
              },
              {
                label: "Packaging",
                value:
                  product?.packaging.fidelity === "provisional"
                    ? "Provisional development stage"
                    : "Approved",
              },
              {
                label: "Laboratory analysis",
                value:
                  product?.analysisStatus === "published"
                    ? "Published"
                    : "Awaiting approved report",
              },
              ...confirmedRows,
            ]}
            footnote={product?.packaging.fidelityNote}
          />
        </Reveal>
      </div>
    </section>
  );
}
