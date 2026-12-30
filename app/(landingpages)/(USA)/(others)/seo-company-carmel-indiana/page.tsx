import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtContent } from "./const/Builtaround";
import { servicesContent } from "./const/Seoservices";
import { processContent } from "./const/Ourprocess";
import { industriesContent } from "./const/Industries";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-04T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company in Carmel, Indiana | Get Free SEO Audit",
  description:
    "Grow your visibility with a SEO company Carmel Indiana focused on local rankings, qualified traffic, leads, and measurable business growth.",
  alternates: {
    canonical: "/seo-company-carmel-indiana",
  },
  openGraph: {
    type: "article",
    title: "SEO Company in Carmel, Indiana | Get Free SEO Audit",
    description:
      "Grow your visibility with a SEO company Carmel Indiana focused on local rankings, qualified traffic, leads, and measurable business growth.",
    url: "https://thegeekonomy.com/seo-company-carmel-indiana",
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
            headline: "SEO Company in Carmel, Indiana | Get Free SEO Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={servicesContent} />
      <StepSection content={processContent} />
      <ImageCardSection content={industriesContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-carmel-indiana" />
      <LandingPageMap location="carmel_indiana" />
      </main>
  );
}