import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { PageHeader } from "@/components/brand/PageHeader";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { site } from "@/content/site";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Our Source",
  description:
    "Learn about North Georgia Natural Springs in Chatsworth, Georgia — a natural spring water company rooted in the North Georgia region.",
  path: "/our-source",
});

export default function OurSourcePage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Our Source", path: "/our-source" },
            ]),
          ),
        }}
      />

      <PageHeader
        index="02"
        label="Our Source"
        title="The place is real."
        accent="The claims stay exact."
      >
        <p>
          {site.name} operates from Chatsworth, Georgia, in North Georgia’s
          mountain foothills. We present only what we can substantiate about
          our origin and leave geological storytelling that lacks evidence off
          this page.
        </p>
      </PageHeader>

      <section className="bg-ice">
        <div className="grid sm:grid-cols-2">
          <div className="relative order-2 min-h-[70svh] bg-ink sm:min-h-full">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-ember"
              aria-hidden="true"
            />
            <Image
              src="/brand/mountains-atmosphere.jpg"
              alt="Atmospheric photograph of layered North Georgia mountain ridges"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5">
              <p className="max-w-[18rem] font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ice/70">
                Regional atmosphere · Not verified source photography
              </p>
            </div>
          </div>

          <div className="section-y order-1 space-y-12 px-[var(--gutter)]">
            <SpecPanel
              title="Established"
              rows={[
                { label: "Company", value: site.name },
                {
                  label: "Location",
                  value: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
                },
                {
                  label: "Category",
                  value: "Natural spring water and bottled-water products",
                },
              ]}
            />
            <SpecPanel
              title="Not claimed"
              rows={[
                {
                  label: "Geology",
                  value: "Aquifer age or subterranean travel time",
                },
                {
                  label: "Property",
                  value:
                    "Source boundaries, protected acreage, or that this photograph documents the source",
                },
                {
                  label: "Capacity",
                  value: "Unverified annual volume or discharge statistics",
                },
              ]}
            />
            <Button href="/business-enquiries">Start a conversation</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
