import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import ImageContent from "@/components/Landingpage/Imagecontent";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { ctaContent } from "./const/CTA";
import { differenceContent } from "./const/Difference";
import { faqContent } from "./const/FAQ";
import { growBusinessContent } from "./const/Growbusiness";
import { heroContent } from "./const/Herosection";
import { industriesContent } from "./const/Industries";
import { localSearchContent } from "./const/Localsearch";
import { ourProcessContent } from "./const/Ourprocess";
import { seoResultsContent } from "./const/Seoresults";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { whyGeekonomyContent } from "./const/Whygeekonomy";

const pageSEO = landingPageSEO.seoPompanoBeachFL;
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
      <ImageContent content={growBusinessContent} />
      <ImageCardSection content={localSearchContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={seoServicesContent} />
      <CardSection content={seoStrategyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <ImageCardSection content={industriesContent} />
      <CardSection content={whyGeekonomyContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={differenceContent} />
      <StepSection content={ourProcessContent} />
      <CTA content={ctaContent} />
      <CardSection content={seoResultsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="pompano_beach" />
      <LocationList region="florida" HidecurrentSlug={pageSEO.slug} />
    </main>
  );
}
