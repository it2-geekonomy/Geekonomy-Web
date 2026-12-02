import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import ImageContent from "@/components/Landingpage/Imagecontent";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { builtAroundContent } from "./const/Builtaround";
import { ctaContent } from "./const/cta";
import { differenceContent } from "./const/Difference";
import { faqContent } from "./const/FAQ";
import { heroContent } from "./const/Herosection";
import { industriesContent } from "./const/Industries";
import { localSeoContent } from "./const/Localseo";
import { nearbyContent } from "./const/Nearby";
import { ourProcessContent } from "./const/Ourprocess";
import { seoResultsContent } from "./const/Seoresults";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { whyLocalSeoContent } from "./const/Whylocalseo";

const pageSEO = landingPageSEO.seoStuartFL;
const MODIFIED_DATE = getLandingUpdatedDate(pageSEO.slug).iso;

export const metadata: Metadata = createLandingPageMetadata(pageSEO);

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
            datePublished: pageSEO.publishedDate,
            dateModified: MODIFIED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtAroundContent} />
      <CardSection content={seoServicesContent} />
      <ServingNearby content={nearbyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={whyGeekonomyContent} />
      <CardSection content={localSeoContent} />
      <CardSection content={seoStrategyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <StepSection content={ourProcessContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <ImageCardSection content={whyLocalSeoContent} />
      <CardSection content={differenceContent} />
      <CTA content={ctaContent} />
      <CardSection content={seoResultsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="stuart" />
      <LocationList region="florida" HidecurrentSlug={pageSEO.slug} />
    </main>
  );
}
