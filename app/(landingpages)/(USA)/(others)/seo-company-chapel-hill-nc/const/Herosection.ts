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
    { value: "Chapel Hill-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "On-Page SEO",
    "Technical SEO",
    "Content Strategy",
    "Link Building",
    "Authority",
];

export const heroContent = {
  label: "Chapel Hill SEO Agency",
  headingMain: "Chapel Hill SEO Company",
  headingHighlight: "That Helps Local Businesses Grow",
  paragraphs: [
    "Be discovered by potential clients searching for what you have to offer. Strategic SEO that will boost your location visibility and bring targeted local traffic and more leads to your business is what Geekonomy has to offer to Chapel Hill companies.",
    "We are a search focussed SEO Company Chapel Hill NC. We use local SEO, technical SEO, content marketing, keyword research, and link building to develop a search strategy that matches your business objectives. We develop an SEO plan around your business objectives, whether you‘re trying to boost your Google rankings, attract more local customers, or develop sustainable organic growth."
  ],
  buttonText: "Get Your Free SEO Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Chapel-Hill.webp",
  imageAlt: "Chapel Hill",
  bannerText: "DATA-DRIVEN SEO THAT TURNS Chapel Hill SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-chapel-hill-nc",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
