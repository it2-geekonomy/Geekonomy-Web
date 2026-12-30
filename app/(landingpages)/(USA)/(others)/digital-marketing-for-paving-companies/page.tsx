import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import TextSection from "@/components/Landingpage/Textsection";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { moreJobsContent } from "./const/Morejobs";
import { servicesContent } from "./const/Whatwedo";
import { localContent } from "./const/Localsearch";
import { specializedContent } from "./const/Whyspecialized";
import { ctaContent } from "./const/CTA";
import { processContent } from "./const/Ourapproach";
import { metricsContent } from "./const/Whatmatters";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.pavingSEO;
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
      <ImageContent content={moreJobsContent} />
      <ImageCardSection content={servicesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <TextSection content={localContent} />
      <CardSection content={specializedContent} />
      <CTA content={ctaContent} />
      <StepSection content={processContent} />
      <CardSection content={metricsContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="usa" />
      </main>
  );
}