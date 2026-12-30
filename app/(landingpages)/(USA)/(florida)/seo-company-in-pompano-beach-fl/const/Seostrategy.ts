import {
  FileText,
  Search,
  Target,
  ChartColumnIncreasing,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Discover",
    desc: [
      "Assess where you are now we analyze your existing website, visibility in local search, keywords opportunities, competitors and technical SEO issues. To identify the factors we may be limiting your relevancy and appropriate opportunities to be in local searches."
    ]
  },
  {
    icon: Target,
    title: "Optimize",
    desc: [
      "After discovering opportunities, we optimize the most important factors to local search. This can be your website content, service pages, Google Business Profile, technical setup, metadata, internal linking, and local business data."
    ]
  },
  {
    icon: FileText,
    title: "Build",
    desc: [
      "Long-term visibility means continuous work. We create support content, increase local relevancy, seek proper authority-building opportunities and grow the ability of your website to reach valuable keywords."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Measure",
    desc: [
      "The tracking of SEO KPI‘s would be based on quantifiable metrics such as the organic traffic, local visibility, keywords, Google Business Profile Clicks, Leads and conversion. This data would act as a focus for optimization strategy, as well as ensuring that the objectives of the business are being achieved."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "A Data-Driven Local SEO Strategy for Pompano Beach Businesses",
  intro: [
    "Real local SEO goes beyond a handful of on-site improvements. Geekonomy leverages data, search trends, competitor information and performance analysis to craft a plan that can evolve with your business. Each phase is dedicated to identifying opportunities, deploying impactful enhancements and tracking success.",
  ],
  card: Items,
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
