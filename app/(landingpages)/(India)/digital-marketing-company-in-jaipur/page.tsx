import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import ComparisonTable from "@/components/Landingpage/ComparisonTable";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { goalContent } from "./const/Bussinessgoal";
import { servicesContent } from "./const/Whatwedo";
import { jaipurContent } from "./const/Whyjaipur";
import { nearbyContent } from "./const/Acrossjaipur";
import { processContent } from "./const/Strategywork";
import { businessContent } from "./const/Strategybussiness";
import { worksContent } from "./const/Whatworks";
import { whyContent } from "./const/Whygeekonomy";
import { ctaContent } from "./const/CTA";
import { comparisonContent } from "./const/Clearcomparison";
import { collaborateContent } from "./const/Collaborate";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.DMJaipur;
const MODIFIED_DATE =
  getLandingUpdatedDate("digital-marketing-company-in-jaipur").iso;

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
            headline: "Digital Marketing Company in Jaipur | Get Free Strategy",
            dateModified: MODIFIED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageCardSection content={goalContent} />
      <CardSection content={servicesContent} />
      <CardSection content={jaipurContent} />
      <ServingNearby content={nearbyContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <StepSection content={processContent} />
      <ImageCardSection content={businessContent} />
      <CardSection content={worksContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <ComparisonTable content={comparisonContent} />
      <CardSection content={collaborateContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-company-in-jaipur" />
      <LandingPageMap location="jaipur" />
      <LocationList region="india" HidecurrentSlug="digital-marketing-company-in-jaipur" />
      </main>
  );
}
