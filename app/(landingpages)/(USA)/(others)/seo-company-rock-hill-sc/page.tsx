import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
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
import { nearbyContent } from "./const/Nearby";
import { searchContent } from "./const/Wheresearch";
import { industriesContent } from "./const/Industries";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-07T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company Rock Hill SC | Local SEO | Get Free Audit",
  description:
    "Choose an SEO company Rock Hill SC businesses trust for local SEO, higher rankings, qualified traffic, leads, and sustainable growth.",
  alternates: {
    canonical: "/seo-company-rock-hill-sc",
  },
  openGraph: {
    type: "article",
    title: "SEO Company Rock Hill SC | Local SEO | Get Free Audit",
    description:
      "Choose an SEO company Rock Hill SC businesses trust for local SEO, higher rankings, qualified traffic, leads, and sustainable growth.",
    url: "https://thegeekonomy.com/seo-company-rock-hill-sc",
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
            headline: "SEO Company Rock Hill SC | Local SEO | Get Free Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={servicesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <ServingNearby content={nearbyContent} />
      <CardSection content={searchContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-rock-hill-sc" />
      <LandingPageMap location="rock_hill_sc" />
      </main>
  );
}
