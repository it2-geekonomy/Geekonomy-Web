import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import ComparisonTable from "@/components/Landingpage/ComparisonTable";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/hero";
import { strategyContent } from "./const/strategy";
import { nearbyContent } from "./const/nearby";
import { servicesContent } from "./const/services";
import { businessTypesContent } from "./const/businessTypes";
import { highIntentContent } from "./const/highIntent";
import { processContent } from "./const/process";
import { targetingContent } from "./const/targeting";
import { whyContent } from "./const/why";
import { comparisonContent } from "./const/comparison";
import { metricsContent } from "./const/metrics";
import { complianceContent } from "./const/compliance";
import { faqContent } from "./const/faq";

const PUBLISHED_DATE = "2026-08-20T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing for Pool Companies in San Diego",
  description:
    "Grow your pool business with a digital marketing agency in San Diego. Get more local visibility, qualified leads, and pool customers.",
  alternates: {
    canonical: "/digital-marketing-for-pool-companies-san-diego",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing for Pool Companies in San Diego",
    description:
      "Grow your pool business with a digital marketing agency in San Diego. Get more local visibility, qualified leads, and pool customers.",
    url: "https://thegeekonomy.com/digital-marketing-for-pool-companies-san-diego",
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
            headline: "Digital Marketing for Pool Companies in San Diego",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={strategyContent} />
      <ServingNearby content={nearbyContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={businessTypesContent} />
      <CardSection content={highIntentContent} />
      <StepSection content={processContent} />
      <CTA content={targetingContent} />
      <CardSection content={whyContent} />
      <ComparisonTable content={comparisonContent} />
      <CTAButton text="Get a Free Consultation" />
      <CardSection content={metricsContent} />
      <CardSection content={complianceContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-for-pool-companies-san-diego" />
      <LandingPageMap location="san_diego" />
    </main>
  );
}
