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

      <section className="border-b border-ink/10 bg-ink text-ice">
        <div className="container-site section-y max-w-4xl">
          <p className="eyebrow !text-aqua">Our Source</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.92]">
            Origin with
            <span className="block text-ember">clarity</span>
          </h1>
          <Waterline className="mt-6 !bg-ember" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ice/70">
            {site.name} operates from Chatsworth, Georgia, in North Georgia’s
            mountain foothills. We present only what we can substantiate about
            our origin and leave geological storytelling that lacks evidence off
            this page.
          </p>
        </div>
      </section>

      <section className="section-y bg-ice">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <SourceReveal className="relative aspect-[4/5] overflow-hidden bg-mist">
            <Image
              src="/brand/mountains-atmosphere.jpg"
              alt="Atmospheric photograph of layered North Georgia mountain ridges"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </SourceReveal>

          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl text-ink">
                What is established
              </h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink/75">
                <li>Company: {site.name}</li>
                <li>
                  Location: {site.address.street}, {site.address.city},{" "}
                  {site.address.region} {site.address.postalCode}
                </li>
                <li>Category: natural spring water and bottled-water products</li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl text-ink">
                What we do not claim here
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/55">
                <li>Aquifer age or subterranean travel time</li>
                <li>Specific source boundaries or protected acreage figures</li>
                <li>
                  That the landscape photograph is a documentary image of the
                  source property
                </li>
                <li>Unverified annual capacity or discharge statistics</li>
              </ul>
            </div>
            <Button href="/business-enquiries">Discuss Your Water Needs</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
