import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { heroContent } from "./const/Herosection";
import { growBusinessContent } from "./const/Growbusiness";
import { localSearchContent } from "./const/Localsearch";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { industriesContent } from "./const/Industries";
import { ourProcessContent } from "./const/Ourprocess";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { differenceContent } from "./const/Difference";
import { ctaContent } from "./const/cta";
import { seoMetricsContent } from "./const/Seometrics";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.seoGeorgetownTX;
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
      <ImageContent content={growBusinessContent} />
      <ImageCardSection content={localSearchContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={seoServicesContent} />
      <CardSection content={seoStrategyContent} />
      <ImageCardSection content={industriesContent} />
      <StepSection content={ourProcessContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={whyGeekonomyContent} />
      <CardSection content={differenceContent} />
      <CTA content={ctaContent} />
      <CardSection content={seoMetricsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="georgetown" />
      <LocationList region="texas" HidecurrentSlug={pageSEO.slug} />
    </main>
  );
}
