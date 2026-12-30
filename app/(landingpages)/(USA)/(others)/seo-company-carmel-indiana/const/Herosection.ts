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
    { value: "10+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Carmel-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "SEO",
    "Google Business Profile",
    "Technical SEO",
    "Content Strategy",
    "On-Page SEO",
    "Link Building",
    "Conversion Optimization",
];

export const heroContent = {
  label: "Carmel SEO Agency",
  headingMain: "Carmel SEO Company",
  headingHighlight: "That Helps Local Businesses Grow",
  paragraphs: [
    "To get found on the web in Carmel it‘s not just a matter of the name of your location on your site. Your potential customers are looking for exact offerings, filtering through local choices, reading reviews and trying to figure out who they can rely on. Strategies that combine search relevance, local cues and conversions get them toward your site.",
    "As a Carmel SEO Company, we develop search strategies that are tailored to your business objectives, not simply achieving high rankings. We use a combination of in-depth keyword research, technical seo, local search optimisation, content, authority building and conversion improvement to increase the number of targeted visitors you receive and convert them into enquiries and customers.",
    "If you require the strongest possible visibility on Google maps, if you wish to optimize your organic rankings or if you are fighting for high intent searches throughout Carmel and the surrounding areas, our approach is centered on creating sustainable search visibility. As a results oriented Carmel **SEO** company, we pinpoint where your large opportunities are and tailor an SEO plan around the search terms that can really make a difference for your business."
  ],
  buttonText: "Get Your Carmel SEO Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/carmel-indiana.png",
  imageAlt: "Carmel SEO Company",
  bannerText: "DATA-DRIVEN SEO THAT TURNS CARMEL SEARCHES INTO CUSTOMERS",
  updatedDateSlug: "seo-company-carmel-indiana",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
