export const site = {
  name: "North Georgia Natural Springs",
  shortName: "NGNS",
  tagline: "From North Georgia. For what comes next.",
  description:
    "North Georgia Natural Springs bottles natural spring water from Chatsworth, Georgia — and works with organizations evaluating supply, distribution, and partnership fit.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://northgeorgianaturalsprings.com",
  phone: {
    display: "706-971-3090",
    href: "tel:+17069713090",
  },
  fax: {
    display: "888-213-4292",
    href: "tel:+18882134292",
    label: "Toll-free fax",
  },
  address: {
    street: "9064 Georgia Highway 225",
    city: "Chatsworth",
    region: "GA",
    postalCode: "30705",
    country: "US",
    countryName: "United States",
  },
  social: {
    instagram: "https://www.instagram.com/ngn.spring/",
  },
  /** Owner-confirm before publishing alternate Georgia Grown contacts */
  unpublishedContacts: {
    georgiaGrownPhone: "(678) 822-3190",
    georgiaGrownEmail: "pross@ngnsprings.com",
  },
} as const;

export type NavItem = {
  href: string;
  label: string;
  /** Hide from primary nav until content gate passes */
  gated?: boolean;
};

export const primaryNav: NavItem[] = [
  { href: "/our-source", label: "Our Source" },
  { href: "/our-water", label: "Our Water" },
  { href: "/business-enquiries", label: "Business Enquiries" },
  { href: "/quality", label: "Quality", gated: true },
  { href: "/contact", label: "Contact" },
];

export function formatAddressLines() {
  const { street, city, region, postalCode, countryName } = site.address;
  return [
    street,
    `${city}, ${region} ${postalCode}`,
    countryName,
  ] as const;
}
