import { Button } from "@/components/brand/Button";
import { SectionIntro } from "@/components/brand/SectionIntro";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { getPrimaryProduct } from "@/content/products";

export function WaterSection() {
  const product = getPrimaryProduct();

  return (
    <section id="water" className="border-y border-ink/10 bg-paper">
      <div className="grid sm:grid-cols-2">
        <div className="section-y px-[var(--gutter)]">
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
              The “pH 7+” mark on our brand artwork is brand graphics, not a
              dated laboratory analysis. When current test reports are approved,
              they appear here with units, sample date, laboratory, and scope.
            </p>
          </SectionIntro>
          <div className="mt-8">
            <Button href="/our-water" variant="secondary">
              See the facts
            </Button>
          </div>
        </div>

        <div className="section-y border-t border-ink/10 px-[var(--gutter)] sm:border-t-0 sm:border-l sm:border-ink/10">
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
                label: "Packaging fidelity",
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
            ]}
            footnote={product?.packaging.fidelityNote}
          />
        </div>
      </div>
    </section>
  );
}
