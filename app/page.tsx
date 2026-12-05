import { BusinessPathways } from "@/components/home/BusinessPathways";
import { CapabilitySection } from "@/components/home/CapabilitySection";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { QualitySection } from "@/components/home/QualitySection";
import { SourceSection } from "@/components/home/SourceSection";
import { WaterSection } from "@/components/home/WaterSection";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <SourceSection />
      <WaterSection />
      <BusinessPathways />
      <CapabilitySection />
      <QualitySection />
      <ProcessSection />
      <FinalCta />
    </main>
  );
}
