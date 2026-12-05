export type PackagingFidelity = "provisional" | "approved";

export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  netContentsLabel: string | null;
  packaging: {
    material: "PET" | "glass" | "other" | "unconfirmed";
    silhouette: string;
    fidelity: PackagingFidelity;
    fidelityNote: string;
  };
  originLocality: string;
  analysisStatus: "none" | "pending" | "published";
  analysisSummary: string | null;
  published: boolean;
};

/**
 * Only one product entry until additional SKUs are owner-approved.
 * Packaging geometry is provisional PET for 3D development.
 */
export const products: Product[] = [
  {
    slug: "natural-spring-water",
    name: "Natural Spring Water",
    category: "Natural spring water",
    description:
      "Bottled natural spring water from North Georgia Natural Springs in Chatsworth, Georgia.",
    netContentsLabel: null,
    packaging: {
      material: "PET",
      silhouette: "Round PET bottle (~500 mL / 16.9 fl oz class) for development staging",
      fidelity: "provisional",
      fidelityNote:
        "3D bottle geometry and front treatment are provisional development assets based on the brand mark. They are not an approved retail SKU silhouette until packaging photographs, dimensions, and label artwork are supplied and approved.",
    },
    originLocality: "Chatsworth, Georgia",
    analysisStatus: "none",
    analysisSummary: null,
    published: true,
  },
];

export function getPublishedProducts() {
  return products.filter((p) => p.published);
}

export function getPrimaryProduct() {
  return getPublishedProducts()[0] ?? null;
}
