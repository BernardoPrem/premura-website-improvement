import type { Metadata } from "next";
import { SITE_CONFIG } from "./constants";

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function createMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = `${title} | ${SITE_CONFIG.name}`;
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
