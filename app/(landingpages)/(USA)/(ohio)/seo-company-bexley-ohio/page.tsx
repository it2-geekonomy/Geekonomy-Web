import type { Metadata } from "next";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import { heroContent } from "./const/Herosection";
import { builtAroundContent } from "./const/Builtaround";
import { nearbyContent } from "./const/Nearby";
import { whyLocalSeoContent } from "./const/Whylocalseo";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { seoServicesContent } from "./const/Seoservices";
import { seoStrategyContent } from "./const/Seostrategy";
import { industriesContent } from "./const/Industries";
import { ctaContent } from "./const/cta";
import { seoResultsContent } from "./const/Seoresults";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.seoBexleyOH;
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
      <ImageContent content={builtAroundContent} />
      <ServingNearby content={nearbyContent} />
      <ImageCardSection content={whyLocalSeoContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={whyGeekonomyContent} />
      <CardSection content={seoServicesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={seoStrategyContent} />
      <ImageCardSection content={industriesContent} />
      <CTA content={ctaContent} />
      <CardSection content={seoResultsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="bexley" />
    </main>
  );
}
