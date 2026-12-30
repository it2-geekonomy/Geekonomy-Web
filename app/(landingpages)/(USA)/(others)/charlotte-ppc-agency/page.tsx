import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ServingNearby from "@/components/Landingpage/NearbyArea";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { servicesContent } from "./const/Whatwedo";
import { areasContent } from "./const/Serviceareas";
import { processContent } from "./const/Howitworks";
import { goalsContent } from "./const/Yourgoal";
import { whyContent } from "./const/Whygeekonomy";
import { googleAdsContent } from "./const/Googleads";
import { industriesContent } from "./const/Industry";
import { ctaContent } from "./const/CTA";
import { measuresContent } from "./const/Measurewhatmatters";
import { costContent } from "./const/PPCmanagmentcost";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.charlottePpcSEO;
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
      <StepSection content={processContent} />
      <CardSection content={goalsContent} />
      <CardSection content={whyContent} />
      <CardSection content={googleAdsContent} />
      <ImageCardSection content={industriesContent} />
      <CTA content={ctaContent} />
      <CardSection content={measuresContent} />
      <CardSection content={costContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="charlotte" />
      </main>
  );
}
