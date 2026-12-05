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
              <Button href="/business-enquiries">Start a conversation</Button>
              <Button href="/quality" variant="secondary">
                See the record
              </Button>
            </div>
          </div>

          <div className="relative min-h-[70svh] border-t border-ink/10 bg-ice sm:min-h-full sm:border-t-0 sm:border-l sm:border-ink/10">
            <div
              className="pointer-events-none absolute inset-0 product-stage opacity-80"
              aria-hidden="true"
            />
            <div className="absolute inset-0 px-8 py-10">
              <BottleStage layout="plate" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
