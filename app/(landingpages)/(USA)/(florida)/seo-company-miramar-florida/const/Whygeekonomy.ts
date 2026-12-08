import {
  Target,
  MapPin,
  BarChart3,
  FileText,
  Users,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Customized SEO Strategies",
    desc: [
      "We tailor our SEO strategies to your business goals, industry, competitors, target audience, and growth opportunities. This helps us focus on the techniques that can deliver the greatest value through your website."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Expertise",
    desc: [
      "We analyze the factors that help businesses improve visibility in specific geographical areas, including local content, location relevance, on-page optimization, and local search signals."
    ]
  },
  {
    icon: BarChart3,
    title: "Data-Driven Optimization",
    desc: [
      "We base SEO decisions on meaningful data by tracking search visibility, website traffic, user behavior, and conversions. These insights help us identify opportunities and continuously improve performance."
    ]
  },
  {
    icon: FileText,
    title: "Transparent Reporting",
    desc: [
      "We provide clear reports on our SEO activities and the progress of your organic search presence. Our reporting highlights valuable performance insights without overwhelming you with unnecessary information."
    ]
  },
  {
    icon: Users,
    title: "Focus on Qualified Traffic and Leads",
    desc: [
      "Increasing traffic alone does not guarantee business growth. We focus on attracting relevant visitors, improving their website experience, and using clear calls to action to turn potential customers into leads."
    ]
  },
  {
    icon: TrendingUp,
    title: "Ongoing SEO Improvements",
    desc: [
      "Search results, competitors, customer behavior, and websites constantly evolve. We monitor performance and adjust our SEO strategies to maintain and improve your organic search visibility over time."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy for SEO in Miramar?",
  intro: [
    "Searching for a seo partner is not only about getting your top keywords ranked. Your seo approach should match your business objectives, target audience, web site and future development plans. Geekonomy takes a pragmatic seo approach, constantly refinements based on the substantial outcomes.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;