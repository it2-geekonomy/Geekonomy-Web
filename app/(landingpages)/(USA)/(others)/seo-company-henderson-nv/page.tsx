import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtContent } from "./const/Buildaround";
import { strategyContent } from "./const/Seostrategy";
import { processContent } from "./const/Ourprocess";
import { whyContent } from "./const/Whygeekonomy";
import { ctaContent } from "./const/CTA";
import { searchingContent } from "./const/Searching";
import { metricsContent } from "./const/Metrics";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-16T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company Henderson NV | Local SEO | Get Free SEO Audit",
  description:
    "Looking for an SEO Company Henderson Nevada? Geekonomy helps businesses improve search visibility, attract qualified traffic, and generate more leads.",
  alternates: {
    canonical: "/seo-company-henderson-nv",
  },
  openGraph: {
    type: "article",
    title: "SEO Company Henderson NV | Local SEO | Get Free SEO Audit",
    description:
      "Looking for an SEO Company Henderson Nevada? Geekonomy helps businesses improve search visibility, attract qualified traffic, and generate more leads.",
    url: "https://thegeekonomy.com/seo-company-henderson-nv",
    publishedTime: PUBLISHED_DATE,
  },
  other: {
    "article:published_time": PUBLISHED_DATE,
  },
};

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: "SEO Company Henderson NV | Local SEO | Get Free SEO Audit",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={strategyContent} />
      <StepSection content={processContent} />
      <CardSection content={whyContent} />
      <CTA content={ctaContent} />
      <CardSection content={searchingContent} />
      <CardSection content={metricsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="seo-company-henderson-nv" />
      <LandingPageMap location="henderson_nv" />
      </main>
  );
}