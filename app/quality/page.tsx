import { Button } from "@/components/brand/Button";
import { PageHeader } from "@/components/brand/PageHeader";
import { SpecPanel } from "@/components/brand/SpecPanel";
import {
  getPublishedQualityDocuments,
  qualityPageCopy,
} from "@/content/quality";
import { site } from "@/content/site";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Quality",
  description:
    "Quality and water-analysis information for North Georgia Natural Springs. Approved laboratory reports will appear here when available.",
  path: "/quality",
});

export default function QualityPage() {
  const docs = getPublishedQualityDocuments();

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Quality", path: "/quality" },
            ]),
          ),
        }}
      />

      <PageHeader
        index="06"
        label="Quality"
        title="Evidence when it is"
        accent="ready to publish"
      >
        <p>{qualityPageCopy.intro}</p>
      </PageHeader>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl space-y-10">
          {docs.length > 0 ? (
            <>
            {docs.map((doc) => (
              <article key={doc.id} className="space-y-5">
                <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
                  {doc.title}
                </h2>
                <p className="text-base leading-relaxed text-ink/72">
                  {doc.summary}
                </p>
                <SpecPanel
                  rows={[
                    { label: "Laboratory", value: doc.laboratory ?? "—" },
                    { label: "Sample date", value: doc.sampleDate ?? "—" },
                    { label: "Applies to", value: doc.productOrSource },
                  ]}
                />
                {doc.href ? (
                  <a
                    href={doc.href}
                    className="inline-flex font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ember"
                  >
                    Download report
                  </a>
                ) : null}
              </article>
            ))}
            <p className="text-sm leading-relaxed text-ink/55">
              {qualityPageCopy.missionNote}
            </p>
            </>
          ) : (
            <div>
              <SpecPanel
                title="Published record"
                rows={[
                  {
                    label: "Documents",
                    value: qualityPageCopy.emptyState,
                  },
                ]}
                footnote={qualityPageCopy.missionNote}
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/business-enquiries">Ask about specifications</Button>
                <Button href={site.phone.href} variant="secondary">
                  Call {site.phone.display}
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
