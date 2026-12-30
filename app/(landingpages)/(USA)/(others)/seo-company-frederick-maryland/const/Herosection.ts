import type { HeroContent } from "@/lib/constants/Landingpagetypes";
import { Search, TrendingUp } from "lucide-react";

export const badges = [
    {
        icon: TrendingUp,
        title: "+ Qualified Leads",
        subtitle: "Calls & quote requests up",
        position: "left-6 top-6",
    },
    {
        icon: Search,
        title: "#1 Local Visibility",
        subtitle: "Google Search & Maps",
        position: "bottom-6 right-6",
    },
];


export const stats = [
    { value: "9+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Frederick-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "On-Page SEO",
    "Technical SEO",
    "Keyword Research",
    "Content SEO",
    "Link Building",
    "Business Optimization",
];

export const heroContent = {
  label: "Frederick SEO Agency",
  headingMain: "Frederick SEO Company",
  headingHighlight: "That Drives Business Growth",
  paragraphs: [
    "Be discovered by more potential customers in Frederick who are searching for what you offer. Geekonomy provides expert search engine optimization designed to increase your search exposure and attract relevant site visitors that turn into enquiries and sales.",
    "As a well established **SEO Company Frederick Maryland** companies can depend on, we use a range of techniques including technical SEO, local optimization, content creation and authority campaigns to deliver sustainable organic growth. We can work with local businesses looking to attract Frederick customers or one that operates throughout Maryland."
  ],
  buttonText: "Get Your Free SEO Audit",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Frederick-Maryland.webp",
  imageAlt: "Frederick Maryland",
  bannerText: "DATA-DRIVEN SEO THAT TURNS Frederick SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-frederick-maryland",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
