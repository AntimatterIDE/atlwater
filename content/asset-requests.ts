/**
 * Owner asset / approval requests — not rendered publicly.
 * Track what is needed before upgrading provisional packaging or gated claims.
 */
export const assetRequests = [
  {
    id: "vector-logo",
    need: "SVG or PDF vector master of the brand mark",
    status: "requested",
    interim: "/brand/logo-mark.jpg",
  },
  {
    id: "bottle-photography",
    need: "Multi-angle product photography of actual packaging",
    status: "requested",
  },
  {
    id: "package-dimensions",
    need: "Package dimensions, material, closure details",
    status: "requested",
  },
  {
    id: "label-artwork",
    need: "Front/back or full label artwork without inventing regulatory panels",
    status: "requested",
  },
  {
    id: "lab-analysis",
    need: "Current laboratory analysis with date, lab, units, and product/source applicability",
    status: "requested",
  },
  {
    id: "enquiry-inbox",
    need: "Approved ENQUIRY_TO_EMAIL destination and Resend credentials",
    status: "requested",
  },
  {
    id: "source-photography",
    need: "Approved source-property photography if documentary claims are desired",
    status: "optional",
  },
] as const;
