import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { strategyContent } from "./const/Bussinessstrategy";
import { servicesContent } from "./const/Whatwedo";
import { industriesContent } from "./const/Industries";
import { goalContent } from "./const/Businessgoal";
import { rightContent } from "./const/Rightstrategy";
import { growthContent, growthCardsContent } from "./const/Bussinessgrowth";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.maduraiSEO;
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
      <ImageCardSection content={strategyContent} />
      <ImageCardSection content={servicesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={industriesContent} />
      <CardSection content={goalContent} />
      <CardSection content={rightContent} />
      <StepSection content={growthContent} />
      <ImageCardSection content={growthCardsContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="madurai" />
      <LocationList region="india" HidecurrentSlug={pageSEO.slug} />
      </main>
  );
}