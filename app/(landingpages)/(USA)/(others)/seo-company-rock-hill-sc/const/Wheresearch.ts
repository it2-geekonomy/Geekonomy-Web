import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  ClipboardCheck,
  FileText,
  Search,
  Funnel,
} from "lucide-react";

export const Lists = [
  {
    icon: Funnel,
    title: "Google Business Profile Optimization",
    desc: [
      "We assist you in matching your Google Business Profile with your services, location, categories, and website so customers have a clearer idea about your business."
    ]
  },
  {
    icon: Search,
    title: "Local Search Visibility",
    desc: [
      "We identify those location based searches that are valuable and optimize the pages that should rank for them. We enable your business to compete in search for those terms where the customer has an intent for a provider close at hand."
    ]
  },
  {
    icon: FileText,
    title: "Local Citations & Business Information",
    desc: [
      "Ensuring a uniform presence of business information across all relevant directories and websites within the industry increases the strength of the location signals and makes it easier for consumers to find the right information on your business."
    ]
  },
  {
    icon: ClipboardCheck,
    title: "Reviews & Reputation Signals",
    desc: [
      "Customer reviews impact trust and local decisions, which can significantly influence your search rankings. We work with businesses to develop a sustainable process for having reviews and managing them, while preserving an authentic online profile."
    ]
  },
  {
    icon: MapPin,
    title: "Location-Focused Website Optimization",
    desc: [
      "Target the markets/regions where you do business and the customers you want to attract. Focusing on relevant service/region keywords in your title tags, wording on your page and meta tags!"
    ]
  },
];

export const searchContent = {
  label: "Searching",
  heading: "Get Found by Customers Searching in Rock Hill",
  intro: [
    "When a user searches for a service in Rock Hill, Google factors in the following when determining where your listing appears: local relevance, business data, website strength, customer reviews, and what association your business has with the area you offer a service in.",
    "What our local SEO does then is to combine all these signals to get your optimum presence in not only organic search but Google Maps."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": "Every great SEO campaign begins with a clear plan. We analyze your Rock Hill market, competitors, and goals to build a custom strategy covering local SEO, on-page optimization, and content — helping your business rank higher and grow steadily.",
    "buttonText": "Get a Free Plan"
  },
  bottom: [
    "The best SEO agency in Rock Hill provides tailored services to improve your search rankings. SEO Rock Hill SC has to offer, Geekonomy, ensures that the connection between local optimization and your overall organic search planning is well handled; a little bit of help from Geekonomy can go a long way toward getting local customers to turn to your business."
  ],
  card: Lists
} satisfies IconCardLayout;
