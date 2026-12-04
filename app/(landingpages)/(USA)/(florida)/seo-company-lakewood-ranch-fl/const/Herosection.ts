import { Search, TrendingUp } from "lucide-react";
import type { HeroContent } from "@/lib/constants/Landingpagetypes";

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
    { value: "8+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Lakewood Ranch-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "On-Page SEO",
    "Technical SEO",
    "Content SEO",
    "Link Building",
    "Conversion-Focused SEO",
];

export const heroContent = {
  label: "Lakewood Ranch SEO Agency",
  headingMain: "Lakewood Ranch SEO Company",
  headingHighlight: "That Helps Local Businesses Get Found",
  paragraphs: [
    "Grow your online visibility, attract more qualified customers, and turn search traffic into real business opportunities with a results-focused **lakewood ranch seo company**. Geekonomy creates customized SEO strategies designed around your business, your customers, and the searches that matter most in Lakewood Ranch.",
    "Whether you are a local service provider, professional firm, retailer, healthcare business, contractor, or growing company, our SEO approach combines local search optimization, technical improvements, content strategy, and conversion-focused optimization to help your website compete in organic search.",
    "Looking for an experienced **seo company lakewood ranch fl** businesses can turn to for a customized growth strategy? Geekonomy can help you build a stronger search presence and create a website that is positioned to attract the right audience.",
  ],
  buttonText: "Get Your Free SEO Audit",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Lakewood-Ranch.webp",
  imageAlt: "Lakewood Ranch",
  stats,
  bannerText: "DATA-DRIVEN SEO THAT TURNS Lakewood Ranch SEARCHES INTO CUSTOMERS",
  keywords: HeroKeywords,
  updatedDateSlug: "seo-company-lakewood-ranch-fl",
} satisfies HeroContent;