import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import TextSection from "@/components/Landingpage/Textsection";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtContent } from "./const/Builtaround";
import { servicesContent } from "./const/Seoservices";
import { strategyContent } from "./const/Seostrategy";
import { nearbyContent } from "./const/Nearby";
import { processContent } from "./const/Ourprocess";
import { whyContent } from "./const/Whygeekonomy";
import { measureContent } from "./const/Measureseo";
import { ctaContent } from "./const/CTA";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-09T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company Frederick Maryland | Get Free SEO Audit",
  description:
    "Get expert SEO services from a trusted SEO company in Frederick Maryland. Improve rankings, local visibility, traffic, and qualified leads.",
  alternates: {
    canonical: "/seo-company-frederick-maryland",
  },
  openGraph: {
    type: "article",
    title: "SEO Company Frederick Maryland | Get Free SEO Audit",
    description:
      "Get expert SEO services from a trusted SEO company in Frederick Maryland. Improve rankings, local visibility, traffic, and qualified leads.",
    url: "https://thegeekonomy.com/seo-company-frederick-maryland",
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
            headline: "SEO Company Frederick Maryland | Get Free SEO Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={servicesContent} />
      <TextSection content={strategyContent} />
      <ServingNearby content={nearbyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <StepSection content={processContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <CardSection content={measureContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-frederick-maryland" />
      <LandingPageMap location="frederick_md" />
      </main>
  );
}