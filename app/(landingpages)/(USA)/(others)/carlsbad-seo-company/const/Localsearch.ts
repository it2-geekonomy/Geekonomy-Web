import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Building2,
  MapPinned,
  FileText,
  BadgeCheck,
  Star,
} from "lucide-react";

export const items = [
  {
    icon: Building2,
    title: "Google Business Profile Optimization",
    desc: "Your google Business profile. Your GBP is an essential local search asset. We optimize your business information, categories, services, descriptions, and other signals to build local relevance so that users can find your business more easily.",
  },
  {
    icon: MapPinned,
    title: "Local Search & Google Maps Visibility",
    desc: "We optimize your website and local listings so that they rank for local searches with a service or product combined with a place. This involves implementing measures that enhance exposure for searches for Carlsbad and related “near me” terms.",
  },
  {
    icon: FileText,
    title: "Location-Relevant Content",
    desc: "Your location and product should be immediately evident on your site. We generate naturally occurring location-specific content that conveys your service offerings aligning to Carlsbad and nearby areas without keyword spamming.",
  },
  {
    icon: BadgeCheck,
    title: "Local Citations & Business Signals",
    desc: "Having consistent business information throughout the relevant directories, local sources, and other media will strengthen your business identity. We ensure your name, address, phone, website, and category details are accurate across all your citation sources.",
  },
  {
    icon: Star,
    title: "Reviews & Local Trust",
    desc: "Customer reviews can impact local ranking as well as purchasing decisions. We assist in integrating reputation and review factors into your general local SEO campaign and establish trust with potential clients.",
  },
];

export const localContent: IconCardLayout = {
  label: "Local Search",
  heading: "Get Found by Customers Searching in Carlsbad",
  intro: ["When potential customers search for a service in Carlsbad, they’ll tend to look for a business that’s local, related, and trustworthy. Geekonomy’s Carlsbad local SEO services help your business appear for these high-intent local searches on Google Search and Google Maps."],
  card: items,
  cta: {
    title: "Not sure where to start?",
    description: "We will build a custom strategy around the channels most relevant to your pool business.",
    buttonText: "Get a Free Plan",
  },
  bottom: ["The objective is not necessarily to rank for “Carlsbad SEO” or “SEO near me.” The objective is to get your business on the first page of search results when people in your area are searching for your product or service."],
};
