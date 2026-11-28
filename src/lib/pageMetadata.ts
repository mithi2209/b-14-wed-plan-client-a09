import type { Metadata } from "next";

const SITE_NAME = "WedPlan";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

type PageMetadataOptions = {
  title: string;
  description: string;
  /** Absolute route path, used for canonical and Open Graph URLs. */
  path?: string;
  /** Use the title exactly as given instead of applying the root title template. */
  absoluteTitle?: boolean;
  /** Keep private dashboard and account pages out of search results. */
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical =
    siteUrl && path ? new URL(path, siteUrl).toString() : undefined;
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
