import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { specializedContent } from "./const/Whyspecializedlist";
import { servicesContent } from "./const/Whatwedo";
import { logisticsContent } from "./const/logisticstypelist";
import { leadContent } from "./const/Leadgeneration";
import { seoContent } from "./const/Seostrategy";
import { conversionContent } from "./const/Conversion";
import { whyContent } from "./const/Whygeekonomy";
import { ctaContent } from "./const/CTA";
import { processContent } from "./const/Ourprocess";
import { growthContent } from "./const/Measurablegrowth";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.logisticsSEO;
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
      <CardSection content={specializedContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={logisticsContent} />
      <StepSection content={leadContent} />
      <CardSection content={seoContent} />
      <CardSection content={conversionContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <StepSection content={processContent} />
      <CardSection content={growthContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="usa" />
      </main>
  );
}