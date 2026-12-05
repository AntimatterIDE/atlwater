export type ClaimStatus = "confirmed" | "awaiting_evidence" | "excluded";

export type Claim = {
  id: string;
  text: string;
  status: ClaimStatus;
  source: string;
  date: string;
  appliesTo: string;
  ownerApproved: boolean;
  notes?: string;
};

/**
 * Claim register — UI and metadata may only surface `confirmed` + ownerApproved claims.
 */
export const claims: Claim[] = [
  {
    id: "company-name",
    text: "The company is North Georgia Natural Springs.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "organization",
    ownerApproved: true,
  },
  {
    id: "location-chatsworth",
    text: "Operating address is 9064 Georgia Highway 225, Chatsworth, Georgia 30705, United States.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "organization",
    ownerApproved: true,
  },
  {
    id: "phone-primary",
    text: "Primary phone is 706-971-3090.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "organization",
    ownerApproved: true,
  },
  {
    id: "fax-tollfree",
    text: "Toll-free fax is 888-213-4292.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "organization",
    ownerApproved: true,
  },
  {
    id: "category-spring-water",
    text: "The company presents natural spring water and bottled-water products.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "product",
    ownerApproved: true,
  },
  {
    id: "mission-quality-environment",
    text: "Mission includes providing high-quality bottled water products while promoting sustainability and environmental responsibility.",
    status: "confirmed",
    source: "https://northgeorgianaturalsprings.com/",
    date: "2024-10-29",
    appliesTo: "organization",
    ownerApproved: true,
    notes: "Mission language only — not proof of carbon neutrality, zero waste, or certified sustainable extraction.",
  },
  {
    id: "logo-ph7-artwork",
    text: "Brand mark includes a “pH 7+” graphic.",
    status: "confirmed",
    source: "Brand mark asset",
    date: "2024-10-29",
    appliesTo: "brand",
    ownerApproved: true,
    notes: "Artwork observation only — not a dated laboratory analysis for current products.",
  },
  {
    id: "instagram-alkaline",
    text: "Natural alkaline springs / alkalinity product claims.",
    status: "awaiting_evidence",
    source: "https://www.instagram.com/ngn.spring/",
    date: "2026-12-05",
    appliesTo: "product",
    ownerApproved: false,
    notes: "Exclude from headlines, schema, and product facts until lab evidence + approval.",
  },
  {
    id: "aquifer-age",
    text: "Aquifer approximately 500 million years old.",
    status: "awaiting_evidence",
    source: "https://www.instagram.com/ngn.spring/",
    date: "2026-12-05",
    appliesTo: "source",
    ownerApproved: false,
  },
  {
    id: "capacity-8b-gallons",
    text: "Access to water at a scale potentially approaching 8 billion gallons annually.",
    status: "excluded",
    source: "Owner-supplied unverified context",
    date: "2026-12-05",
    appliesTo: "capability",
    ownerApproved: false,
    notes:
      "Distinguish natural flow, sustainable yield, permitted extraction, capture, bottling throughput, sellable supply, and actual production. Do not publish until exact metric, units, period, basis, and approval.",
  },
  {
    id: "mountain-photo-source-property",
    text: "Mountain photograph depicts the actual source property.",
    status: "excluded",
    source: "Website TEMP-bg-mtns.jpg",
    date: "2024-10-29",
    appliesTo: "source",
    ownerApproved: false,
    notes: "Use only as regional atmosphere with an honest caption unless owner confirms.",
  },
  {
    id: "walk-in-retail",
    text: "Address is a walk-in retail location with public visitor hours.",
    status: "excluded",
    source: "Not established on first-party site",
    date: "2026-12-05",
    appliesTo: "organization",
    ownerApproved: false,
  },
  {
    id: "private-label-bulk-export",
    text: "Private-label bottling, bulk tanker supply, export, co-packing, home delivery, or national distribution as live offerings.",
    status: "excluded",
    source: "Not confirmed",
    date: "2026-12-05",
    appliesTo: "services",
    ownerApproved: false,
    notes: "Enquiry intentions may exist without implying active service lines.",
  },
];

export function getConfirmedClaims() {
  return claims.filter((c) => c.status === "confirmed" && c.ownerApproved);
}

export function getClaim(id: string) {
  return claims.find((c) => c.id === id);
}

export function isClaimPublishable(id: string) {
  const claim = getClaim(id);
  return Boolean(claim && claim.status === "confirmed" && claim.ownerApproved);
}
