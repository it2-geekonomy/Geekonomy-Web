import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { specializedContent } from "./const/Whyspecializedlist";
import { servicesContent } from "./const/Whatwedo";
import { logisticsContent } from "./const/logisticstypelist";
import { leadContent } from "./const/Leadgeneration";
import { seoContent } from "./const/Seostrategy";
import { conversionContent } from "./const/Conversion";
import { whyContent } from "./const/Whygeekonomy";
import { ctaContent } from "./const/CTA";
import { processContent } from "./const/Ourprocess";
import { growthContent } from "./const/Measurablegrowth";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-08-26T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing for Logistics Companies | Free Audit",
  description:
    "Grow your logistics business with digital marketing for logistics companies strategies that generate qualified leads, and turn searches into customers.",
  alternates: {
    canonical: "/digital-marketing-for-logistics-companies",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing for Logistics Companies | Free Audit",
    description:
      "Grow your logistics business with digital marketing for logistics companies strategies that generate qualified leads, and turn searches into customers.",
    url: "https://thegeekonomy.com/digital-marketing-for-logistics-companies",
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
            headline: "Digital Marketing for Logistics Companies | Free Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={specializedContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={logisticsContent} />
      <StepSection content={leadContent} />
      <CardSection content={seoContent} />
      <CardSection content={conversionContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <StepSection content={processContent} />
      <CardSection content={growthContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-for-logistics-companies" />
      <LandingPageMap location="usa" />
      </main>
  );
}
