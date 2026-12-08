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
    title: "Strategy Built Around Your Business",
    desc: [
      "We don't start with a generic checklist. We consider your services, target customers, competition, website, and geographic market before prioritizing SEO opportunities."
    ]
  },
  {
    icon: MapPin,
    title: "Local and Organic SEO Working Together",
    desc: [
      "Your customers may discover you through Google Maps, local searches, service-related queries, or traditional organic results. We optimize your search presence across these important discovery points."
    ]
  },
  {
    icon: Search,
    title: "Semantic, Intent-Driven Content",
    desc: [
      "Instead of forcing keywords into pages, we build content around search intent, related topics, entities, and the questions customers use when researching your services."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO Foundation",
    desc: [
      "A strong content strategy needs a technically sound website behind it. We address issues affecting crawling, indexing, page experience, site structure, and overall search accessibility."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Focused Optimization",
    desc: [
      "More visibility is only part of the equation. We look for opportunities to turn organic visitors into calls, enquiries, bookings, quote requests, and other meaningful actions."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Performance Tracking",
    desc: [
      "You should understand what your SEO investment is accomplishing. We track meaningful performance indicators and use the data to continuously refine the campaign."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Fort Walton Beach SEO Company?",
  intro: [
    "Effective SEO requires more than optimizing a few keywords. It involves understanding your business, target customers, competition, website, and geographic market. Geekonomy develops a strategy around these factors so each part of the campaign supports your business goals.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;