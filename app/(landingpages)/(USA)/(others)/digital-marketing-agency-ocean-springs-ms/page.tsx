import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtBusinessContent } from "./const/Builtbusiness";
import { challengesContent } from "./const/Whatholding";
import { servicesContent } from "./const/Marketingservice";
import { goalsContent } from "./const/Businessgoal";
import { digitalGrowthContent } from "./const/Digitalgrowth";
import { industriesContent } from "./const/Industries";
import { whyContent } from "./const/Whygeekonomy";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { businessGrowthContent } from "./const/Businessgrowth";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.oceanSpringsSEO;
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
      <ImageContent content={builtBusinessContent} />
      <CardSection content={challengesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={servicesContent} />
      <CardSection content={goalsContent} />
      <CardSection content={digitalGrowthContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={whyContent} />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={businessGrowthContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="ocean_springs" />
      </main>
  );
}
