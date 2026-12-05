import type { Metadata } from "next";
import { site } from "@/content/site";

export function createPageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const url = new URL(path, site.url).toString();
  const fullTitle =
    title === site.name ? title : `${title} · ${site.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/brand/mountains-atmosphere.jpg",
          width: 1926,
          height: 919,
          alt: `${site.name} — North Georgia regional landscape`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/mountains-atmosphere.jpg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
