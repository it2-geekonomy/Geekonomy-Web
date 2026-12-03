import {
  FileText,
  MapPin,
  Search,
  Target,
  Settings,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Service + Location Searches",
    desc: [
      "Customers may also search for a certain service, with a location, when they are ready to investigate further. We discover relevant mixes of your services, along with Apopka-based search terms, and use them in a natural way throughout the right pages."
    ]
  },
  {
    icon: Target,
    title: "Search Intent Matters",
    desc: [
      "Choosing the right keywords is more than simply searching volume. We analyze each search to make sure a visitor is getting access to the information they are seeking (whether that be commercial, informational, navigational or transactional)."
    ]
  },
  {
    icon: FileText,
    title: "Dedicated Service Pages",
    desc: [
      "Having individual dedicated service pages means more than that, it allows you to send your website in-depth information about each one of your services. Each service should have its own page to solve that particular customer need, adding local information that makes sense."
    ]
  },
  {
    icon: Settings,
    title: "Supporting Content",
    desc: [
      "Use blog posts, guides, FAQs and other educational resources to complement your money pages by providing answers to related questions and addressing similar subjects. This adds a layer of contextual information around your core services."
    ]
  },
  {
    icon: MapPin,
    title: "Local Relevance Without Keyword Stuffing",
    desc: [
      "Should it happen to sound at all natural when read by a human. We certainly don‘t want to use the same phrase repeatedly but we do use location references in appropriate places to lend context and value to the discussion."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "Local Keyword Strategy for Apopka Business",
  intro: [
    "Local SEO begins by researching how your ideal customers are already searching for your products and services.Geekonomy will create a cross-section of your keywords that we will use to tie your essential services to potentially self-targeted location searches.",
  ],
  card: Items,
  bottom: [
    "Geekonomy involves service keywords, location, search intent and other supporting information in order to build a local keyword strategy that can be adapted according to developments within your business and the search environment.",
  ],
} satisfies IconCardLayout;
