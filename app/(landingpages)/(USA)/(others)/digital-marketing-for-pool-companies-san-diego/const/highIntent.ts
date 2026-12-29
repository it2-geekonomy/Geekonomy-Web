import { Search, MapPin, LayoutTemplate, Map, Megaphone, MousePointerClick } from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const points = [
  {
    icon: Search,
    title: "Target the searches that drive leads",
    desc: "Rather than using just general search terms, we discover variations that clearly show a willingness to buy.We will create additional content for your site based on the common questions customers ask before they hire a pool company, further increasing the usefulness and visibility of your website.",
  },
  {
    icon: MapPin,
    title: "Improve Google Maps visibility",
    desc: "For local pool companies, being visible in the local results on Google can still bring some high-value calls, website visits, and direction requests. Our local SEO campaign can consist of Google Business Profile optimization, category and service optimization, review strategies, local citations, consistent business information, and locally relevant content.",
  },
  {
    icon: LayoutTemplate,
    title: "Build service-specific landing pages",
    desc: "One page can often be too much for the most relevant services. We will give each highly relevant service its own dedicated page when the services include pool cleaning, repair, remodeling, resurfacing, construction, and maintenance.",
  },
  {
    icon: Map,
    title: "Strengthen San Diego Geographic Relevance",
    desc: "Your clients will look for pool builders in various communities all over the San Diego region. We automatically generate local relevance through helpful local content, service-area pages, project examples, and local optimization, not through lightweight pages that are just rebranded with a different city name.",
  },
  {
    icon: Megaphone,
    title: "Capture Customers Beyond Organic Search",
    desc: "SEO is one element of the search experience. For competitive or high-value services, Google Ads can enable your company to gain visibility for relevant searches straight away as you wait for your organic rankings to build up. A mixture of paid and organic search can provide stronger cover for your customers’ search path.",
  },
  {
    icon: MousePointerClick,
    title: "Turn Search Traffic Into Pool Leads",
    desc: "Getting discovered is just the beginning. Your landing pages need to be friendly to your visitors, making the obvious (what you do), the compelling (why they should trust your company), and the next step (what you want them to do).",
  },
];

export const flow1 = ["Search", "Landing Page", "Trust", "Inquiry", "Consultation", "Customer"];

export const highIntentContent = {
  label: "HIGH-INTENT SEARCH",
  heading: "Marketing That Targets High-Intent Searches",
  intro: [
    "When homeowners search for pool service, they will run to the internet, usually Google, to compare local businesses, read reviews, view services, and request quotes. Appearing in the search results for the right keywords can place your company in front of potential customers at the right moment.",
    "The search strategy that Geekonomy creates utilizes local SEO, service-based SEO, content optimization for Google Maps, and paid search to fulfill the demand for the whole San Diego area."
  ],
  flowLabel: "We optimize the journey from:",
  bottom: [
    "The result is a search method that is less ranking-centric and more geared toward providing you with qualified opportunities for your San Diego pool business."
  ],
  card: points,
  flow: flow1
} satisfies IconCardLayout;
