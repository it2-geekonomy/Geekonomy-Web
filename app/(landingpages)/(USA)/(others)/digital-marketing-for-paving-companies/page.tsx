import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import TextSection from "@/components/Landingpage/Textsection";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { moreJobsContent } from "./const/Morejobs";
import { servicesContent } from "./const/Whatwedo";
import { localContent } from "./const/Localsearch";
import { specializedContent } from "./const/Whyspecialized";
import { ctaContent } from "./const/CTA";
import { processContent } from "./const/Ourapproach";
import { metricsContent } from "./const/Whatmatters";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-01T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing for Paving Companies | Get Free Audit",
  description:
    "Get more paving leads with digital marketing for paving companies. Attract local customers, increase estimate requests, and grow your paving business.",
  alternates: {
    canonical: "/digital-marketing-for-paving-companies",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing for Paving Companies | Get Free Audit",
    description:
      "Get more paving leads with digital marketing for paving companies. Attract local customers, increase estimate requests, and grow your paving business.",
    url: "https://thegeekonomy.com/digital-marketing-for-paving-companies",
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
            headline: "Digital Marketing for Paving Companies | Get Free Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={moreJobsContent} />
      <ImageCardSection content={servicesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <TextSection content={localContent} />
      <CardSection content={specializedContent} />
      <CTA content={ctaContent} />
      <StepSection content={processContent} />
      <CardSection content={metricsContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-for-paving-companies" />
      <LandingPageMap location="usa" />
      </main>
  );
}
