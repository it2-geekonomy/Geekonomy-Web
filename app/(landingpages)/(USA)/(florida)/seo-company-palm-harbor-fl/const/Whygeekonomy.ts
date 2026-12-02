import {
  Target,
  Search,
  Settings,
  Eye,
  Funnel,
  MapPin,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Customized Approaches",
    desc: [
      "All campaigns are focused around your website, industry, competition and business objectives."
    ]
  },
  {
    icon: MapPin,
    title: "Local & Organic SEO",
    desc: [
      "Enhance search engine visibility of your website in both regular and local search engines."
    ]
  },
  {
    icon: Search,
    title: "Data-Driven Decisions",
    desc: [
      "Utilize performance data to pinpoint areas of improvement and focus time and effort on high-impact enhancements."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Oriented SEO",
    desc: [
      "This is where inbound marketing and SEO smile to the customer. In addition to optimization for the visibility of the website, it is the optimization for the conversion of the visitor into a prospect."
    ]
  },
  {
    icon: Eye,
    title: "Transparent reporting",
    desc: [
      "Enables tracking how your SEO campaign is doing clearly."
    ]
  },
  {
    icon: Settings,
    title: "Endless Optimization",
    desc: [
      "Since SEO is an ongoing process, strategies are constantly refined to adapt to changing search behavior, competition, and business needs."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as a Palm Harbor SEO Company?",
  intro: [
    "Deciding on an SEO provider is deciding on a strategy that can develop in parallel with your business. Geekonomy employs a cost effective, business-oriented mix of local presence, technical SEO, content and authority building rather than any single technique.",
    "Our approach is built around:",
  ],
  card: WhyGeekonomyItems,
  bottom: [
    "Find out how Geekonomy can make your search engine marketing campaign focus solely on achieving long-lasting search results, rather than on the larger concerns of your business.",
  ],
} satisfies IconCardLayout;