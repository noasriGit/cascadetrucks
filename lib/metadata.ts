import type { Metadata } from "next";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/url";

/**
 * Share image used when a page does not supply its own. Must be a raster file:
 * Facebook, LinkedIn, X, and iMessage do not render SVG share images.
 */
export const defaultShareImage = {
  url: absoluteUrl(media.teamPhoto.src),
  alt: media.teamPhoto.alt,
};

interface BuildMetadataArgs {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/coverage/dump-truck-insurance". */
  path: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: BuildMetadataArgs): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image
    ? { url: absoluteUrl(image.src), alt: image.alt }
    : defaultShareImage;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: site.brandName,
      locale: "en_US",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
