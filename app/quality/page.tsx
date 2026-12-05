import { Button } from "@/components/brand/Button";
import { Waterline } from "@/components/brand/Waterline";
import {
  getPublishedQualityDocuments,
  qualityPageCopy,
} from "@/content/quality";
import { site } from "@/content/site";
import {
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo/json-ld";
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
    <main id="main-content" className="section-y">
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

      <div className="container-site max-w-3xl space-y-8">
        <header className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mineral-600">
            Quality
          </p>
          <h1 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            {qualityPageCopy.title}
          </h1>
          <Waterline />
          <p className="text-lg leading-relaxed text-navy-900/80">
            {qualityPageCopy.intro}
          </p>
        </header>

        {docs.length > 0 ? (
          <ul className="space-y-4">
            {docs.map((doc) => (
              <li
                key={doc.id}
                className="border border-stone-100 bg-white/70 p-5"
              >
                <h2 className="text-lg font-semibold text-navy-900">
                  {doc.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                  {doc.summary}
                </p>
                <dl className="mt-4 grid gap-2 text-sm text-navy-900/70 sm:grid-cols-2">
                  <div>
                    <dt className="font-medium">Laboratory</dt>
                    <dd>{doc.laboratory ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Sample date</dt>
                    <dd>{doc.sampleDate ?? "—"}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-medium">Applies to</dt>
                    <dd>{doc.productOrSource}</dd>
                  </div>
                </dl>
                {doc.href ? (
                  <a
                    href={doc.href}
                    className="mt-4 inline-flex text-sm font-medium text-navy-700 underline"
                  >
                    Download report
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-stone-100 bg-stone-50 p-6">
            <p className="text-base leading-relaxed text-navy-900/80">
              {qualityPageCopy.emptyState}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/business-enquiries">Discuss specifications</Button>
              <Button href={site.phone.href} variant="secondary">
                Call {site.phone.display}
              </Button>
            </div>
          </div>
        )}

        <p className="text-sm leading-relaxed text-navy-900/60">
          {qualityPageCopy.missionNote}
        </p>
      </div>
    </main>
  );
}
