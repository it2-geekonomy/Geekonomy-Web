import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { servicesContent } from "./const/Whatwedo";
import { areasContent } from "./const/Serviceareas";
import { processContent } from "./const/Howitworks";
import { goalsContent } from "./const/Yourgoal";
import { whyContent } from "./const/Whygeekonomy";
import { googleAdsContent } from "./const/Googleads";
import { industriesContent } from "./const/Industry";
import { ctaContent } from "./const/CTA";
import { measuresContent } from "./const/Measurewhatmatters";
import { costContent } from "./const/PPCmanagmentcost";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-08-25T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Charlotte PPC Agency | Best Charlotte PPC Company",
  description:
    "Partner with the best Charlotte PPC agency that drives qualified leads, maximizes ad spend, and turns Google Ads into measurable business growth.",
  alternates: {
    canonical: "/charlotte-ppc-agency",
  },
  openGraph: {
    type: "article",
    title: "Charlotte PPC Agency | Best Charlotte PPC Company",
    description:
      "Partner with the best Charlotte PPC agency that drives qualified leads, maximizes ad spend, and turns Google Ads into measurable business growth.",
    url: "https://thegeekonomy.com/charlotte-ppc-agency",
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
            headline: "Charlotte PPC Agency | Best Charlotte PPC Company",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={servicesContent} />
      <ServingNearby content={areasContent} />
      <StepSection content={processContent} />
      <CardSection content={goalsContent} />
      <CardSection content={whyContent} />
      <CardSection content={googleAdsContent} />
      <ImageCardSection content={industriesContent} />
      <CTA content={ctaContent} />
      <CardSection content={measuresContent} />
      <CardSection content={costContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="charlotte-ppc-agency" />
      <LandingPageMap location="charlotte" />
      </main>
  );
}