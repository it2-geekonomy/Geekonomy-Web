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
    { value: "8+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Rock Hill-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "On-Page SEO",
    "Technical SEO",
    "Content Authority",
    "Topical Authority",
    "Link Building",
];

export const heroContent = {
  label: "Rock Hill SEO Agency",
  headingMain: "Rock Hill SEO Company",
  headingHighlight: "That Helps Local Businesses Grow",
  paragraphs: [
    "Your customers are searching online prior to calling, visiting, or requesting a quote. If your business isn‘t found during those searches, you‘re losing potential opportunities to compete in Rock Hill and the market area.",
    "Geekonomy is an SEO Company for Rock Hill SC businesses that provides SEO solutions based on actual search patterns, local market reach and scalable business results. We integrate technical SEO, on-site content creation, local optimization and authority marketing to drive relevant traffic to your site.",
    "For a Rock Hill SEO company we‘re all about the searches that count for you, we help you leverage increased search visibility into calls, leads and customers."
  ],
  buttonText: "Get Your Free SEO Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/rock-hill-herosection.png",
  imageAlt: "Company in Rock hill",
  bannerText: "DATA-DRIVEN SEO THAT TURNS ROCK HILL SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-rock-hill-sc",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
