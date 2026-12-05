import { Button } from "@/components/brand/Button";
import { PageHeader } from "@/components/brand/PageHeader";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { BottleStage } from "@/components/three/BottleStage";
import { getPrimaryProduct } from "@/content/products";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Our Water",
  description:
    "Product characteristics for North Georgia Natural Springs natural spring water from Chatsworth, Georgia.",
  path: "/our-water",
});

export default function OurWaterPage() {
  const product = getPrimaryProduct();

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Our Water", path: "/our-water" },
            ]),
          ),
        }}
      />

      <PageHeader
        index="03"
        label="Our Water"
        title="Clear water."
        accent="Clear facts."
      >
        <p>{product?.description}</p>
      </PageHeader>

      <section className="bg-ice">
        <div className="grid sm:grid-cols-2">
          <div className="section-y space-y-10 px-[var(--gutter)]">
            <SpecPanel
              title="Product facts"
              rows={[
                { label: "Category", value: product?.category ?? "—" },
                {
                  label: "Origin locality",
                  value: product?.originLocality ?? "—",
                },
                {
                  label: "Net contents",
                  value: product?.netContentsLabel ?? "Not published yet",
                },
                {
                  label: "Analysis",
                  value:
                    product?.analysisStatus === "published"
                      ? (product.analysisSummary ?? "Published")
                      : "Laboratory analysis will appear here when current reports are approved.",
                },
              ]}
              footnote={
                product?.packaging.fidelity === "provisional"
                  ? product.packaging.fidelityNote
                  : undefined
              }
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/business-enquiries">Discuss fit</Button>
              <Button href="/quality" variant="secondary">
                See the record
              </Button>
            </div>
          </div>

          <div className="relative min-h-[70svh] border-t border-ink/10 bg-[#070d16] sm:min-h-full sm:border-t-0 sm:border-l sm:border-ink/10">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-ember"
              aria-hidden="true"
            />
            <BottleStage layout="plate" />
            <p className="pointer-events-none absolute bottom-4 left-4 z-10 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice/45">
              Provisional packaging
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
