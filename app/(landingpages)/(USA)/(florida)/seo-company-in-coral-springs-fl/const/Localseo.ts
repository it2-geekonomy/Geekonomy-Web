import {
  Search,
  MapPin,
  Target,
  Phone,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Start With Search & Competitor Research",
    desc: [
      "We find the most relevant search queries for your business, check who else is competing for them, and spot opportunities that your business has a genuine chance of ranking for. This ensures we invest time into the keywords and pages that can deliver real business benefit."
    ]
  },
  {
    icon: MapPin,
    title: "Build Local Relevance",
    desc: [
      "There must be signals on your website of what you do, where you do it and who you do it for. We bolster those signals via service pages, geo-optimization, Google Business Profile or GBP optimization, internal links and relevant local content."
    ]
  },
  {
    icon: Target,
    title: "Optimize for the Right Search Intent",
    desc: [
      "Not all searches are created equal. We match your pages to the specific user‘s intent from those looking for information to those who are ready to contact you."
    ]
  },
  {
    icon: Phone,
    title: "Turn Visibility Into Leads",
    desc: [
      "Getting visitors is half the battle. We study how they navigate your site and what allows them to convert. Calls to action, contact forms, service information, and conversion tracking all give your organic visibility conversion opportunities that are tracked."
    ]
  }
];

export const localSeoContent = {
  label: "Local SEO Services",
  heading: "A Local SEO Strategy Built Around Your Business",
  intro: [
    "Each business has unique customers, market and competition, services or products offered and development objectives. That is why we don´t offer an individual SEO checklist for all our clients. Our first step is to learn what your customers are looking for.",
  ],
  card: Items,
  bottom: [
    "The outcome is an SEO strategy to enhance **relevant visibility, qualified traffic, and business growth** not rankings.",
  ],
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
