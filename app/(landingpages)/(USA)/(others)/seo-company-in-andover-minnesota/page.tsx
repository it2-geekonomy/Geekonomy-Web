import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtContent } from "./const/Buildaround";
import { localContent } from "./const/Localsearch";
import { servicesContent } from "./const/Seoservices";
import { industriesContent } from "./const/Industries";
import { growthContent } from "./const/Businessgrowth";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { resultsContent } from "./const/Seoresults";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-17T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company in Andover Minnesota | Get Free SEO Audit",
  description:
    "Looking for an SEO company in Andover Minnesota? Geekonomy provides local SEO, technical SEO, content, and strategies built to grow your visibility.",
  alternates: {
    canonical: "/seo-company-in-andover-minnesota",
  },
  openGraph: {
    type: "article",
    title: "SEO Company in Andover Minnesota | Get Free SEO Audit",
    description:
      "Looking for an SEO company in Andover Minnesota? Geekonomy provides local SEO, technical SEO, content, and strategies built to grow your visibility.",
    url: "https://thegeekonomy.com/seo-company-in-andover-minnesota",
    publishedTime: PUBLISHED_DATE,
  },
  other: {
    "article:published_time": PUBLISHED_DATE,
  },
};

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: "SEO Company in Andover Minnesota | Get Free SEO Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={localContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={growthContent} />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <CardSection content={resultsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-in-andover-minnesota" />
      <LandingPageMap location="andover_mn" />
      </main>
  );
}