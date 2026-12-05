import { Button } from "@/components/brand/Button";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { BottleStage } from "@/components/three/BottleStage";
import { getPrimaryProduct } from "@/content/products";
import {
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo/json-ld";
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
    <main id="main-content" className="bg-ice">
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

      <div className="container-site grid gap-12 section-y lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="space-y-7">
          <p className="eyebrow">Our Water</p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-ink">
            {product?.name ?? "Natural Spring Water"}
          </h1>
          <span className="waterline" aria-hidden="true" />
          <p className="text-lg leading-relaxed text-ink/75">
            {product?.description}
          </p>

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

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/business-enquiries">Discuss Your Water Needs</Button>
            <Button href="/quality" variant="secondary">
              Quality information
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="stage-orb stage-orb--light w-full max-w-md space-y-3">
            <BottleStage />
            <p className="text-xs leading-relaxed text-ink/50">
              3D packaging shown is a provisional development visualization. It
              is not an approved retail SKU claim until packaging assets are
              confirmed.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
