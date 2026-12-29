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
    { value: "Andover-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Keyword Research",
    "On-Page SEO",
    "Technical SEO",
    "Local SEO",
    "Content SEO",
    "Link Building",
];

export const heroContent = {
  label: "Andover SEO Agency",
  headingMain: "Andover SEO Company",
  headingHighlight: "That Helps Local Businesses Get Found",
  paragraphs: [
    "Achieve increased exposure, relevant Website visitors and leads through an SEO campaign tailored to your business objectives. Geekonomy is an SEO Company in Andover Minnesota working with local Businesses to boost their Google presence with a mixture of local SEO, technical optimization, content, on page improvements and conversion focused SEO.",
    "A powerful search engine presence begins with the ability to easily determine what customers are searching for and where they find the information about services like yours. We help identify search opportunities, optimize your website around targeted keywords, enhance core website technical factors and develop content that gives search engines and potential customers better understanding of your solutions.",
    "However, regardless of whether you‘d like to enhance your local visibility, drive more qualified visitors, generate more calls, or increase inquiries to your website, our SEO process is built with clear business goals rather than simply rankings in mind."
  ],
  buttonText: "Get Free SEO Consultation",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Andover.webp",
  imageAlt: "Andover",
  bannerText: "DATA-DRIVEN SEO THAT TURNS Andover SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-in-andover-minnesota",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
