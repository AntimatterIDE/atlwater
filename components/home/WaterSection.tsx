import { Button } from "@/components/brand/Button";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { Waterline } from "@/components/brand/Waterline";
import { getPrimaryProduct } from "@/content/products";

export function WaterSection() {
  const product = getPrimaryProduct();

  return (
    <section id="water" className="section-y border-y border-ink/8 bg-paper">
      <div className="container-site grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="space-y-6">
          <p className="eyebrow">Our Water</p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] text-ink">
            Clear water.
            <span className="block">Clear facts.</span>
          </h2>
          <Waterline />
          <p className="measure text-lg leading-relaxed text-ink/75">
            {product?.description ??
              "Natural spring water from Chatsworth, Georgia."}
          </p>
          <p className="measure text-sm leading-relaxed text-ink/55">
            The “pH 7+” mark on our brand artwork is brand graphics, not a dated
            laboratory analysis. When current test reports are approved, they
            appear here with units, sample date, laboratory, and scope.
          </p>
          <Button href="/our-water" variant="secondary">
            View water details
          </Button>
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
    </section>
  );
}
