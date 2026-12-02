import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { ctaContent } from "./const/cta";
import { faqContent } from "./const/FAQ";
import { heroContent } from "./const/Herosection";
import { industriesContent } from "./const/Industries";
import { localLeadContent } from "./const/Locallead";
import { localSeoContent } from "./const/Localseo";
import { nearbyContent } from "./const/Nearby";
import { approachContent } from "./const/Approach";
import { seoResultsContent } from "./const/Seoresults";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { whySeoMatterContent } from "./const/Whyseomatter";

const pageSEO = landingPageSEO.seoMiramarFL;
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
      <ImageCardSection content={localSeoContent} />
      <ServingNearby content={nearbyContent} />
      <CardSection content={whySeoMatterContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={seoServicesContent} />
      <CardSection content={localLeadContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <StepSection content={approachContent} />
      <CardSection content={whyGeekonomyContent} />
      <CardSection content={seoResultsContent} />
      <CTA content={ctaContent} />
      <CardSection content={seoStrategyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="miramar" />
      <LocationList region="florida" HidecurrentSlug={pageSEO.slug} />
    </main>
  );
}
