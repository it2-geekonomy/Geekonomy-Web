import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { servicesContent } from "./const/Seoservices";
import { nearbyContent } from "./const/Nearby";
import { strategyContent } from "./const/Seostrategy";
import { industriesContent } from "./const/Industries";
import { processContent } from "./const/Ourprocess";
import { differentContent } from "./const/Differents";
import { resultsContent } from "./const/Resultmatters";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-16T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company Chapel Hill NC | Local SEO | Get Free Audit",
  description:
    "Grow your local visibility with a SEO Company Chapel Hill North Carolina focused on qualified traffic, stronger rankings, and more leads for your business.",
  alternates: {
    canonical: "/seo-company-chapel-hill-nc",
  },
  openGraph: {
    type: "article",
    title: "SEO Company Chapel Hill NC | Local SEO | Get Free Audit",
    description:
      "Grow your local visibility with a SEO Company Chapel Hill North Carolina focused on qualified traffic, stronger rankings, and more leads for your business.",
    url: "https://thegeekonomy.com/seo-company-chapel-hill-nc",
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
            headline: "SEO Company Chapel Hill NC | Local SEO | Get Free Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={servicesContent} />
      <ServingNearby content={nearbyContent} />
      <CardSection content={strategyContent} />
      <ImageCardSection content={industriesContent} />
      <StepSection content={processContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={differentContent} />
      <CardSection content={resultsContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-chapel-hill-nc" />
      <LandingPageMap location="chapel_hill_nc" />
      </main>
  );
}