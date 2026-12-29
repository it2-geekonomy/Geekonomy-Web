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
    { value: "6+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Henderson-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "On-Page SEO",
    "Technical SEO",
    "Content SEO",
    "Authority Building",
];

export const heroContent = {
  label: "Henderson SEO Agency",
  headingMain: "Henderson SEO Company",
  headingHighlight: "That Helps You Get Found & Grow",
  paragraphs: [
    "Get more exposure, focused traffic and more leads! We create an SEO strategy tailored to meet your company‘s goals. As a results driven Henderson SEO Company, Geekonomy uses local SEO, search engine optimization and content strategy to optimize your web page for the most important keywords.",
    "If your goal is to improve your local rankings, increase inquiries from people seeking your business, or boost your organic visibility, we will create an SEO strategy customized to your industry, your competition, and your growth targets."
  ],
  buttonText: "Get Your Free SEO Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Henderson.webp",
  imageAlt: "Henderson",
  bannerText: "DATA-DRIVEN SEO THAT TURNS Henderson SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-henderson-nv",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
