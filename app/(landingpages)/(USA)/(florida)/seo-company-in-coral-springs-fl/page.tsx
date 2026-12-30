import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import LandingPageForm from "@/components/forms/LandingPageForm";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import TextSection from "@/components/Landingpage/Textsection";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { ctaContent } from "./const/CTA";
import { builtAroundContent } from "./const/Builtaround";
import { faqContent } from "./const/FAQ";
import { heroContent } from "./const/Herosection";
import { industriesContent } from "./const/Industries";
import { localSeoContent } from "./const/Localseo";
import { metricsContent } from "./const/Metrics";
import { ourProcessContent } from "./const/Ourprocess";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { whyGeekonomyContent } from "./const/Whygeekonomy";

const pageSEO = landingPageSEO.seoCoralSpringsFL;
const modifiedDate = getLandingUpdatedDate(pageSEO.slug);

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
            dateModified: modifiedDate.iso,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtAroundContent} />
      <CardSection content={seoServicesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={localSeoContent} />
      <TextSection content={seoStrategyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <StepSection content={ourProcessContent} />
      <ImageCardSection content={industriesContent} />
      <TextSection content={metricsContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyGeekonomyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="coral_springs" />
      <LocationList region="florida" HidecurrentSlug={pageSEO.slug} />
    </main>
  );
}
