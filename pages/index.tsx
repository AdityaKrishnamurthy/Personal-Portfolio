import { headingFromLeft } from "@content/FramerMotionVariants";

import AnimatedHeading from "@components/FramerMotion/AnimatedHeading";
import { Epigraph } from "@content/epigraphs";
import epigraphsData from "@content/epigraphs";
import EpigraphsSection from "@components/Home/EpigraphsSection";
import Contact from "@components/Contact";
import HeroSection from "@components/Home/HeroSection";
import Metadata from "@components/MetaData";
import React from "react";
import Script from "next/script";
import SkillSection from "@components/Home/SkillSection";
import pageMeta from "@content/meta";

export default function Home({
  epigraphs,
}: {
  epigraphs: Epigraph[];
}) {
  return (
    <>
      <Metadata
        title={pageMeta.home.title}
        description={pageMeta.home.description}
        previewImage={pageMeta.home.image}
        keywords={pageMeta.home.keywords}
      />
      <Script
        id="person-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Aditya K",
            url: "https://github.com/AdityaKrishnamurthy",
            jobTitle: "Computer Science Student (AIML)",
            worksFor: {
              "@type": "Organization",
              name: "Jain University",
              url: "https://www.jainuniversity.ac.in",
            },
            sameAs: [
              "https://github.com/AdityaKrishnamurthy",
              "https://linkedin.com/in/adityak11",
              "https://x.com/CrescendoFluffy",
              "https://instagram.com/adityakrishnamurthy",
              "https://leetcode.com/u/AdityaK61/",
            ],
            description:
              "A Tech Enthusiast studying Computer Science (AIML) at Jain University - interested in AI, building full-stack applications, and creating intelligent software.",
          }),
        }}
      />
      <div className="relative w-full dark:bg-darkPrimary dark:text-gray-100">
        <HeroSection />

        {/* Content Sections */}
        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SkillSection />
            <EpigraphsSection
              epigraphs={epigraphs}
            />
            <Contact />
          </div>
        </div>
      </div>
    </>
  );
}

export function HomeHeading({ title }: { title: React.ReactNode | string }) {
  return (
    <AnimatedHeading
      className="w-full my-2 text-2xl sm:text-3xl font-bold text-left font-inter"
      variants={headingFromLeft}
    >
      {title}
    </AnimatedHeading>
  );
}

export function getStaticProps() {
  return {
    props: { epigraphs: epigraphsData.slice(0, 4) },
  };
}
