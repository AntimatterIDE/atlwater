import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import { SourceReveal } from "@/components/motion/SourceReveal";
import { site } from "@/content/site";
import {
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Our Source",
  description:
    "Learn about North Georgia Natural Springs in Chatsworth, Georgia — a natural spring water company rooted in the North Georgia region.",
  path: "/our-source",
});

export default function OurSourcePage() {
  return (
    <main id="main-content" className="section-y">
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

      <div className="container-site space-y-12">
        <header className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Our Source
          </p>
          <h1 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Origin with clarity
          </h1>
          <Waterline />
          <p className="text-lg leading-relaxed text-navy-900/80">
            {site.name} operates from Chatsworth, Georgia, in North Georgia’s
            mountain foothills. We present only what we can substantiate about
            our origin and leave geological storytelling that lacks evidence off
            this page.
          </p>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <SourceReveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] bg-stone-100">
            <Image
              src="/brand/mountains-atmosphere.jpg"
              alt="Atmospheric photograph of layered North Georgia mountain ridges"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </SourceReveal>

          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              What is established
            </h2>
            <ul className="space-y-3 text-base leading-relaxed text-navy-900/80">
              <li>Company: {site.name}</li>
              <li>
                Location: {site.address.street}, {site.address.city},{" "}
                {site.address.region} {site.address.postalCode}
              </li>
              <li>Category: natural spring water and bottled-water products</li>
            </ul>
            <h2 className="pt-4 font-display text-2xl font-semibold text-navy-900">
              What we do not claim here
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-navy-900/65">
              <li>Aquifer age or subterranean travel time</li>
              <li>Specific source boundaries or protected acreage figures</li>
              <li>
                That the landscape photograph is a documentary image of the
                source property
              </li>
              <li>Unverified annual capacity or discharge statistics</li>
            </ul>
            <Button href="/business-enquiries">Discuss Your Water Needs</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
