import { Button } from "@/components/brand/Button";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { Waterline } from "@/components/brand/Waterline";
import { getPrimaryProduct } from "@/content/products";

export function WaterSection() {
  const product = getPrimaryProduct();

  return (
    <section id="water" className="section-y">
      <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Our Water
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Natural spring water, clearly described
          </h2>
          <Waterline />
          <p className="measure text-base leading-relaxed text-navy-900/80">
            {product?.description ??
              "Natural spring water from Chatsworth, Georgia."}
          </p>
          <p className="measure text-sm leading-relaxed text-navy-900/60">
            The “pH 7+” mark on our brand artwork is brand graphics, not a dated
            laboratory analysis. When current test reports are approved, they
            will appear here with units, sample date, laboratory, and scope.
          </p>
          <Button href="/our-water" variant="secondary">
            View water details
          </Button>
        </div>

        <SpecPanel
          title="What we can state today"
          rows={[
            { label: "Category", value: product?.category ?? "Natural spring water" },
            { label: "Origin locality", value: product?.originLocality ?? "Chatsworth, Georgia" },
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
