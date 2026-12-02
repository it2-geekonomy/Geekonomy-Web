
import {
  BadgeCheck,
  Target,
  FileCheck,
  MapPin,
  Star,
  FileText,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const MetricsItems = [
  {
    icon: BadgeCheck,
    title: "Google Business Profile Optimization",
    desc: [
      "Maximize key Business information and enhance the quality and relevance of your Google Business Profile to support local discovery."
    ]
  },
  {
    icon: Target,
    title: "Local Keyword Targeting",
    desc: [
      "We determine keywords that combine your products / services and locations and naturally integrate them into pages that are designed to meet customer searches."
    ]
  },
  {
    icon: FileCheck,
    title: "Citation Consistency",
    desc: [
      "Provides consistent, relevant business data across all directories. Ensures the information about your business on the directories is accurate, up-to-date and consistent."
    ]
  },
  {
    icon: MapPin,
    title: "Local Landing Pages",
    desc: [
      "Having alone location and service pages can enable your site to meet certain local search requirements, while also providing visitors with valuable information about your specific services."
    ]
  },
  {
    icon: Star,
    title: "Reviews and Reputation Signals",
    desc: [
      "Customer reviews are a boon to new customers, and add further value to your listing in local search."
    ]
  },
  {
    icon: FileText,
    title: "Local Content Opportunities",
    desc: [
      "Identify locally relevant topics and questions that can be turned into useful content to help your website develop topical relevance and meet the needs of your target audience."
    ]
  }
];

export const localSeoContent = {
  label: "Local SEO",
  heading: "Local SEO That Helps You Get Found in Stuart",
  intro: [
    "Having a strong local search presence allows your business to serve customers looking for products and services close to them. Geekonomy will create a local SEO plan to optimize your visibility in local search results and ensure consistency through the user experience.",
    "At a stuart seo company, we work on all the factors affecting local visibility Google Business Profile optimization, on page content with a focus on the location, location specific landing pages, consistency of citations, site internal linking, and local signals.",
  ],
  subheading: "Our strategy can include:",
  card: MetricsItems,
} satisfies IconCardLayout;