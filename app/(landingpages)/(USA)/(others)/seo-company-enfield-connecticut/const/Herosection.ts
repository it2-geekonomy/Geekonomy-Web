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
    { value: "7+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Enfield-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Technical SEO",
    "On-Page SEO",
    "Local SEO",
    "Content SEO",
    "Keyword Research",
    "Internal Linking",
    "Link Building",
    "Authority",
    "Conversion Rate Optimize",
];

export const heroContent = {
  label: "Enfield SEO Agency",
  headingMain: "Enfield SEO Company",
  headingHighlight: "That Helps Local Businesses Get Found",
  paragraphs: [
    "When potential Customers are searching on Google for Products or Services in Enfield your Business must show up. Geekonomy assists Local Businesses in Enfield to improve their organic listing, bring relevant site visitors, and convert search traffic to leads. We develop strategies based on your business goals, customer profile, competition and local SEO opportunities.",
    "We don‘t just focus on keywords, we work across the spectrum of technical seo, local optimization, content, on page and conversion lead recommendations to build a more robust presence on the search engines. If you are looking for a seo company in enfield ct, Geekonomy will create a strategy tailored around your specific needs and your ideal customer.",
    "If your business is a small, expanding local business or an established company looking to improve your web presence, our goal is to make it simple for prospective customers to find the services you provide at the exact time they are searching for them."
  ],
  buttonText: "Get Your Free SEO Audit",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Enfield.webp",
  imageAlt: "Enfield",
  bannerText: "DATA-DRIVEN SEO THAT TURNS Enfield SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-enfield-connecticut",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
