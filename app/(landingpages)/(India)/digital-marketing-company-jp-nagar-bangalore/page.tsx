import type { Metadata } from "next";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { heroContent } from "./const/Herosection";
import CTAButton from "@/components/Landingpage/CTAbutton";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { DigiServices } from "./const/Digiservice";
import { WhyNeedDigi } from "./const/Whyneeddigi";
import { DigiStrategy } from "./const/Digistrategy";
import { SeoServices } from "./const/Seoservices";
import { GeoOptimize } from "./const/GEOoptimize";
import { Measure } from "./const/Measure";
import CTA from "@/components/Landingpage/CTA";
import { ctaContent } from "./const/cta";
import FAQ from "@/components/Landingpage/FAQ";
import { faqContent } from "./const/FAQ";
import { ourProcessContent } from "./const/Ourprocess";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import { industriesContent } from "./const/Industries";

const pageSEO = landingPageSEO.DMJpNagar;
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
      <CardSection content={DigiServices} />
      <CardSection content={WhyNeedDigi} />
      <CTAButton text="Get Your Free Digital Marketing Strategy"/>
      <CardSection content={DigiStrategy} />
      <CardSection content={SeoServices} />
      <CTAButton text="Get Your Free Digital Marketing Strategy"/>
      <CardSection content={GeoOptimize} />
      <ImageCardSection content={industriesContent} />
      <CardSection content={whyGeekonomyContent} />
      <StepSection content={ourProcessContent} />
      <CTA content={ctaContent} />
      <CardSection content={Measure} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="Jp_Nagar"  />
      </main>
  );
}
