export type QualityDocument = {
  id: string;
  title: string;
  summary: string;
  laboratory: string | null;
  sampleDate: string | null;
  productOrSource: string;
  href: string | null;
  published: boolean;
  ownerApproved: boolean;
};

/**
 * Quality library — empty until owner supplies approved reports.
 * `/quality` stays out of primary nav while this array has no published docs.
 */
export const qualityDocuments: QualityDocument[] = [];

export function getPublishedQualityDocuments() {
  return qualityDocuments.filter((d) => d.published && d.ownerApproved);
}

export function hasQualityContent() {
  return getPublishedQualityDocuments().length > 0;
}

export const qualityPageCopy = {
  title: "Quality",
  intro:
    "When current laboratory reports and quality documentation are approved for publication, they will appear here with sample identity, laboratory, test date, units, and accessible summaries.",
  emptyState:
    "No approved quality documents are published yet. For business discussions about specifications and testing, please start an enquiry or call us.",
  missionNote:
    "Our mission includes environmental responsibility. That mission statement is not, by itself, proof of carbon neutrality, sustainable extraction certification, recyclable packaging claims, or zero-waste performance.",
} as const;
