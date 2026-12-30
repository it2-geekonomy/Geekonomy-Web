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
import { builtBusinessContent } from "./const/Builtbusiness";
import { challengesContent } from "./const/Whatholding";
import { servicesContent } from "./const/Marketingservice";
import { goalsContent } from "./const/Businessgoal";
import { digitalGrowthContent } from "./const/Digitalgrowth";
import { industriesContent } from "./const/Industries";
import { whyContent } from "./const/Whygeekonomy";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { businessGrowthContent } from "./const/Businessgrowth";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-03T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Ocean Springs, MS | Free Plan",
  description:
    "Grow your Ocean Springs business with SEO, PPC, local search, social media and digital marketing ocean springs strategies built to generate customers.",
  alternates: {
    canonical: "/digital-marketing-agency-ocean-springs-ms",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing Agency in Ocean Springs, MS | Free Plan",
    description:
      "Grow your Ocean Springs business with SEO, PPC, local search, social media and digital marketing ocean springs strategies built to generate customers.",
    url: "https://thegeekonomy.com/digital-marketing-agency-ocean-springs-ms",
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
            headline: "Digital Marketing Agency in Ocean Springs, MS | Free Plan",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtBusinessContent} />
      <CardSection content={challengesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={servicesContent} />
      <CardSection content={goalsContent} />
      <CardSection content={digitalGrowthContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={whyContent} />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={businessGrowthContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-agency-ocean-springs-ms" />
      <LandingPageMap location="ocean_springs" />
      </main>
  );
}