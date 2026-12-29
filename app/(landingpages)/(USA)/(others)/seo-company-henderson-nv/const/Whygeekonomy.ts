import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Eye,
  Funnel,
  MapPin,
  Fingerprint,
  Settings,
  Search,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Search,
    title: "Strategies Based on Search Intent",
    desc: [
      "We determine what prospective clients are searching for and tailor your pages to match the most appropriate search terms for your practice."
    ]
  },
  {
    icon: MapPin,
    title: "Local and Organic SEO Together",
    desc: [
      "Local visibility and legacy organic rankings can compliment each other. We improve your website and local presence so you appear more broadly in search."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO and Content Working Together",
    desc: [
      "Solid content requires a well-functioning website. We take care of that as well so that search engines’ crawlers can also crawl, index and understand the more important pages of the website."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "Track significant SEO measurements like organic traffic, search impressions, keyword visibility, and leads so that you can keep track of the development of your campaign."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Focused Optimization",
    desc: [
      "Ranking is only one aspect. We also concentrate on designing pages and user experiences that help convert relevant traffic into inquiries and sales."
    ]
  },
  {
    icon: Fingerprint,
    title: "No Cookie-Cutter SEO Packages",
    desc: [
      "Your sector, competition, website and target group are not the same. Your SEO set-up must be based on that not along a standardized list of requirements."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Businesses Choose Geekonomy for SEO",
  intro: [
    "When choosing an SEO company you‘re not getting a cookie cutter approach. Geekonomy employs a comprehensive strategy incorporating technical SEO, content, local search, and search intent to develop a plan toward your objectives."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
