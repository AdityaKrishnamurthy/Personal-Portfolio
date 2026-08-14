import { useEffect, useState } from "react";
import { NextSeo } from "next-seo";
import useWindowLocation from "@hooks/useWindowLocation";

type Props = {
  title: string;
  description: string;
  previewImage?: string;
  keywords?: string;
  suffix?: string;
};

export default function MetaData({
  title,
  description,
  previewImage,
  keywords,
  suffix,
}: Props) {
  const { currentURL } = useWindowLocation();

  return (
    <NextSeo
      title={title + (suffix ? ` - ${suffix}` : "")}
      description={
        description ||
        "Aditya K - Full-Stack Developer & AI Enthusiast"
      }
      canonical={currentURL}
      additionalMetaTags={[
        {
          name: "author",
          content: "Aditya K",
        },
        {
          name: "robots",
          content:
            "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
        },
        {
          name: "theme-color",
          content: "#0f172a",
        },
        ...(keywords
          ? [
              {
                name: "keywords",
                content: `${keywords}, Aditya K, Aditya Krishnamurthy, AdityaK61, full-stack developer, AI`,
              },
            ]
          : [
              {
                name: "keywords",
                content:
                  "Aditya K, Aditya Krishnamurthy, AdityaK61, full-stack developer, AI engineer, Jain University",
              },
            ]),
      ]}
      additionalLinkTags={[
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/logo.svg",
        },
        {
          rel: "alternate icon",
          href: "/logo.svg",
        },
        {
          rel: "manifest",
          href: "/manifest.json",
        },
        {
          rel: "apple-touch-icon",
          href: "/logo.svg",
          sizes: "192x192",
        },
      ]}
      openGraph={{
        type: "website",
        url: currentURL,
        title: title + (suffix ? ` - ${suffix}` : ""),
        description:
          description ||
          "Aditya K - Full-Stack Developer & AI Enthusiast",
        profile: {
          firstName: "Aditya",
          lastName: "K",
          gender: "Male",
          username: "AdityaKrishnamurthy",
        },
        article: {
          tags: keywords?.split(","),
          authors: ["https://github.com/AdityaKrishnamurthy"],
        },
        images: [
          {
            url: previewImage
              ? (previewImage.startsWith("http")
                  ? previewImage
                  : `https://portfolio.adityak.tech${previewImage.startsWith("/") ? "" : "/"}${previewImage}`)
              : "https://portfolio.adityak.tech/logo.png",
            width: 1200,
            height: 630,
            alt: title,
            type: "image/png",
          },
        ],
        siteName: "Aditya K",
      }}
      twitter={{
        handle: "@CrescendoFluffy",
        site: "@CrescendoFluffy",
        cardType: "summary_large_image",
      }}
    />
  );
}
