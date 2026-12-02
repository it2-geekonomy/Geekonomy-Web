import {
  Search,
  Target,
  Eye,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Understand How St. Joseph Customers Search",
    desc: [
      "Search behavior is different depending on location, industry, and customer intent. We study how your customer is searching for your business, services, solutions in St. Joseph, and craft a strategy around the searches that best fit your business."
    ]
  },
  {
    icon: Target,
    title: "Target High-Intent Local Searches",
    desc: [
      "Not all searches are relevant for us. We are targeting the search terms with true buying intent, such as local search term, specific search term, pricing, book an appointment, get a quote, near me search term. which lead us to turn organic visibilities into valuable enquiries and leads."
    ]
  },
  {
    icon: Eye,
    title: "Build Visibility Beyond Traditional Rankings",
    desc: [
      "And it‘s not just blue links anymore! You need to optimize for Google Maps, local search results, featured snippets, and a whole new kind of AI-driven search experience. Geekonomy helps you craft an online presence that works across every key discovery method to keep your company visible now and in the future."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "St. Joseph SEO Strategy Focused on Local Customers",
  intro: [
    "Getting found for broad keywords is just one of many factors that will lead to a successful search engine optimization campaign. Your site will also need to rank when consumers in St. Joseph are searching for the products & services you offer.",
    "Our approach integrates local search indicators, context-relevant content, and technical optimization to bring your business in front of high buying intent customers.",
  ],
  card: Items,
} satisfies IconCardLayout;