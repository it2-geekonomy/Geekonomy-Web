import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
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

const pageSEO = landingPageSEO.carlsbadSEO;
const MODIFIED_DATE = getLandingUpdatedDate(pageSEO.slug).iso;

export const metadata: Metadata = createLandingPageMetadata(pageSEO, heroContent.image);

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: pageSEO.title,
            dateModified: MODIFIED_DATE,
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
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="carlsbad" />
      </main>
  );
}
