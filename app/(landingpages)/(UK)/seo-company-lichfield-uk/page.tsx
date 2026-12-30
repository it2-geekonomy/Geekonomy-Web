import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import Hero from "@/components/Landingpage/Hero";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import CTA from "@/components/Landingpage/CTA";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import FAQ from "@/components/Landingpage/FAQ";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import { heroContent } from "./const/Herosection";
import { whyGeekonomyContent } from "./const/Whygeekonomy";
import { SeoServices } from "./const/Seoservices";
import { ctaContent } from "./const/cta";
import { faqContent } from "./const/FAQ";
import { industriesContent } from "./const/Industries";
import { SeoResult } from "./const/Seoresult";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import { ourProcessContent } from "./const/Ourprocess";
import { LocalSeo } from "./const/Localseo";

const pageSEO = landingPageSEO.seoLichfieldUK;
const MODIFIED_DATE = getLandingUpdatedDate(heroContent.updatedDateSlug).iso;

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
            headline: "SEO Company in Lichfield UK | Local SEO Services",
            dateModified: MODIFIED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={SeoServices} />
      <CardSection content={whyGeekonomyContent} />
      <StepSection content={ourProcessContent} /> 
      <ImageCardSection content={LocalSeo} />
      <ImageCardSection content={industriesContent} />
      <CTA content={ctaContent} />
      <CardSection content={SeoResult} /> 
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-lichfield-uk" />
      <LandingPageMap location="lichfield" />
      </main>
  );
} 
