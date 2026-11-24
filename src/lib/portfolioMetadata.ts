import type { Metadata } from "next";

export function portfolioMetadata(
  title: string,
  description: string,
  path: string,
  image: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "AJ Builds Drone",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
