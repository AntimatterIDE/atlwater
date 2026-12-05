import { Button } from "@/components/brand/Button";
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

      <section className="border-b border-ink/10 bg-ink text-ice">
        <div className="container-site section-y max-w-3xl">
          <p className="eyebrow !text-aqua">Quality</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92]">
            {qualityPageCopy.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ice/70">
            {qualityPageCopy.intro}
          </p>
        </div>
      </section>

      <section className="section-y bg-ice">
        <div className="container-site max-w-3xl space-y-8">
          {docs.length > 0 ? (
            <ul className="space-y-4">
              {docs.map((doc) => (
                <li key={doc.id} className="border border-ink/10 bg-paper p-6">
                  <h2 className="font-display text-2xl text-ink">{doc.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {doc.summary}
                  </p>
                  <dl className="mt-5 grid gap-3 text-sm text-ink/65 sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold uppercase tracking-[0.12em] text-[0.65rem] text-mineral">
                        Laboratory
                      </dt>
                      <dd>{doc.laboratory ?? "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-[0.12em] text-[0.65rem] text-mineral">
                        Sample date
                      </dt>
                      <dd>{doc.sampleDate ?? "—"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-semibold uppercase tracking-[0.12em] text-[0.65rem] text-mineral">
                        Applies to
                      </dt>
                      <dd>{doc.productOrSource}</dd>
                    </div>
                  </dl>
                  {doc.href ? (
                    <a
                      href={doc.href}
                      className="mt-5 inline-flex text-sm font-semibold uppercase tracking-[0.12em] text-ember underline"
                    >
                      Download report
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-ink/10 bg-paper p-8">
              <p className="text-base leading-relaxed text-ink/75">
                {qualityPageCopy.emptyState}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/business-enquiries">Discuss specifications</Button>
                <Button href={site.phone.href} variant="secondary">
                  Call {site.phone.display}
                </Button>
              </div>
            </div>
          )}

          <p className="text-sm leading-relaxed text-ink/50">
            {qualityPageCopy.missionNote}
          </p>
        </div>
      </section>
    </main>
  );
}
