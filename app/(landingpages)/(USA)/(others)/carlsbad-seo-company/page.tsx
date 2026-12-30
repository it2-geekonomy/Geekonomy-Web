import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import ComparisonTable from "@/components/Landingpage/ComparisonTable";
import { heroContent } from "./const/Herosection";
import { servicesContent } from "./const/Whatwedo";
import { areasContent } from "./const/Seoservices";
import { whyContent } from "./const/Whyus";
import { ctaContent } from "./const/CTA";
import { localContent } from "./const/Localsearch";
import { comparisonContent, comparisonButtonText } from "./const/Tablesection";
import { processContent } from "./const/Ourapproach";
import { growthContent } from "./const/Growth";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-08-24T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Carlsbad SEO Company That Turns Searches Into Customer",
  description:
    "Grow your business with Carlsbad SEO company that drives qualified traffic, improves local rankings, and turns high-intent searches into customers.",
  alternates: {
    canonical: "/carlsbad-seo-company",
  },
  openGraph: {
    type: "article",
    title: "Carlsbad SEO Company That Turns Searches Into Customer",
    description:
      "Grow your business with Carlsbad SEO company that drives qualified traffic, improves local rankings, and turns high-intent searches into customers.",
    url: "https://thegeekonomy.com/carlsbad-seo-company",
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
            headline: "Carlsbad SEO Company That Turns Searches Into Customer",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={servicesContent} />
      <ServingNearby content={areasContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <CardSection content={localContent} />
      <ComparisonTable content={comparisonContent} />
      <CTAButton text={comparisonButtonText} />
      <StepSection content={processContent} />
      <CardSection content={growthContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="carlsbad-seo-company" />
      <LandingPageMap location="carlsbad" />
      </main>
  );
}
